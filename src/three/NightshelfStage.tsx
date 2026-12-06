import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ACTIVITIES, NavTabId } from '../data/portfolioData';
import { SKY_THEMES, ThemeKey } from '../data/themes';
import { buildBookTextures } from './coverGenerator';

interface NightshelfStageProps {
  activeTab: NavTabId;
  activeIndex: number;
  openBookId: number | null;
  theme: ThemeKey;
  onSelectIndex: (idx: number) => void;
  onOpenBook: (activityId: number) => void;
  onReady?: () => void;
}

interface BookMeshRecord {
  id: number;
  index: number;
  root: THREE.Group;
  hingeGroup: THREE.Group;
  coverMat: THREE.MeshStandardMaterial;
}

const SKY_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const SKY_FRAGMENT_SHADER = `
  uniform vec3 uZenith;
  uniform vec3 uMid;
  uniform vec3 uDusk;
  uniform vec3 uHorizon;
  uniform float uDim;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    float y = clamp(vUv.y, 0.0, 1.0);
    vec3 col = mix(uHorizon, uDusk, smoothstep(0.0, 0.34, y));
    col = mix(col, uMid, smoothstep(0.32, 0.68, y));
    col = mix(col, uZenith, smoothstep(0.65, 1.0, y));

    // Subtle atmospheric horizon glow drift
    float glow = exp(-pow((y - 0.14) * 5.0, 2.0)) * (0.045 + 0.015 * sin(uTime * 0.4));
    col += uHorizon * glow;
    col *= (1.0 - uDim);
    gl_FragColor = vec4(col, 1.0);
  }
`;

const STAR_VERTEX_SHADER = `
  attribute float aPhase;
  attribute float aSize;
  uniform float uTime;
  uniform float uIntensity;
  varying float vAlpha;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float twinkle = 0.45 + 0.55 * sin(uTime * 1.45 + aPhase);
    vAlpha = twinkle * uIntensity;
    gl_PointSize = aSize * (0.85 + 0.3 * twinkle);
  }
`;

const STAR_FRAGMENT_SHADER = `
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.04, d);
    gl_FragColor = vec4(1.0, 0.97, 0.92, soft * vAlpha);
  }
`;

export const NightshelfStage: React.FC<NightshelfStageProps> = ({
  activeTab,
  activeIndex,
  openBookId,
  theme,
  onSelectIndex,
  onOpenBook,
  onReady,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  // Refs synced with latest React state so RAF loop stays smooth without recreating scene
  const stateRef = useRef({
    activeTab,
    activeIndex,
    openBookId,
    theme,
    hoveredIndex: -1,
    wheelAngle: (activeIndex / ACTIVITIES.length) * Math.PI * 2,
    targetAngle: (activeIndex / ACTIVITIES.length) * Math.PI * 2,
    wheelYOffset: activeTab === 'activities' ? 0 : -12.5,
    wheelZOffset: activeTab === 'activities' ? 0 : -6.5,
    wheelOpacityScale: activeTab === 'activities' ? 1 : 0.35,
    pointerX: 0,
    pointerY: 0,
    skyDim: 0,
  });

  const callbacksRef = useRef({ onSelectIndex, onOpenBook });
  callbacksRef.current = { onSelectIndex, onOpenBook };

  const skyUniformsRef = useRef<{
    uZenith: { value: THREE.Color };
    uMid: { value: THREE.Color };
    uDusk: { value: THREE.Color };
    uHorizon: { value: THREE.Color };
    uDim: { value: number };
    uTime: { value: number };
  } | null>(null);

  const starUniformsRef = useRef<{
    uTime: { value: number };
    uIntensity: { value: number };
  } | null>(null);

  const bookRecordsRef = useRef<BookMeshRecord[]>([]);

  // Update target wheel angle when activeIndex changes
  useEffect(() => {
    stateRef.current.activeIndex = activeIndex;
    const step = (Math.PI * 2) / ACTIVITIES.length;
    const current = stateRef.current.wheelAngle;
    const rawTarget = activeIndex * step;
    // Shortest angular path around the ring
    const diff = Math.atan2(Math.sin(rawTarget - current), Math.cos(rawTarget - current));
    const finalAngle = current + diff;
    gsap.to(stateRef.current, {
      wheelAngle: finalAngle,
      duration: 0.78,
      ease: 'power3.out',
    });
  }, [activeIndex]);

  // Transition wheel position & sky dimming per tab / openBookId
  useEffect(() => {
    stateRef.current.activeTab = activeTab;
    stateRef.current.openBookId = openBookId;
    const isAct = activeTab === 'activities';

    gsap.to(stateRef.current, {
      wheelYOffset: isAct ? 0 : -12.5,
      wheelZOffset: isAct ? 0 : -6.5,
      skyDim: openBookId !== null ? 0.45 : isAct ? 0.0 : activeTab === 'home' ? 0.06 : 0.22,
      duration: 0.75,
      ease: 'power3.out',
    });

    // Animate hinged cover opening for the active book
    bookRecordsRef.current.forEach((rec) => {
      const shouldOpen = openBookId === rec.id && isAct;
      gsap.to(rec.hingeGroup.rotation, {
        y: shouldOpen ? -Math.PI * 0.72 : 0,
        duration: shouldOpen ? 0.85 : 0.55,
        ease: 'power3.inOut',
      });
    });
  }, [activeTab, openBookId]);

  // Smoothly interpolate sky palette on theme change
  useEffect(() => {
    stateRef.current.theme = theme;
    const cfg = SKY_THEMES[theme];
    if (skyUniformsRef.current) {
      const targetZenith = new THREE.Color(cfg.zenith);
      const targetMid = new THREE.Color(cfg.mid);
      const targetDusk = new THREE.Color(cfg.dusk);
      const targetHorizon = new THREE.Color(cfg.horizon);
      gsap.to(skyUniformsRef.current.uZenith.value, {
        r: targetZenith.r,
        g: targetZenith.g,
        b: targetZenith.b,
        duration: 0.9,
      });
      gsap.to(skyUniformsRef.current.uMid.value, {
        r: targetMid.r,
        g: targetMid.g,
        b: targetMid.b,
        duration: 0.9,
      });
      gsap.to(skyUniformsRef.current.uDusk.value, {
        r: targetDusk.r,
        g: targetDusk.g,
        b: targetDusk.b,
        duration: 0.9,
      });
      gsap.to(skyUniformsRef.current.uHorizon.value, {
        r: targetHorizon.r,
        g: targetHorizon.g,
        b: targetHorizon.b,
        duration: 0.9,
      });
    }
    if (starUniformsRef.current) {
      gsap.to(starUniformsRef.current.uIntensity, {
        value: cfg.starIntensity,
        duration: 0.9,
      });
    }
  }, [theme]);

  // Initialize Three.js WebGL stage once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch {
      setWebglFailed(true);
      onReady?.();
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0.1, 9.6);

    // 1. Sky Dome Quad
    const initialTheme = SKY_THEMES[stateRef.current.theme];
    const skyUniforms = {
      uZenith: { value: new THREE.Color(initialTheme.zenith) },
      uMid: { value: new THREE.Color(initialTheme.mid) },
      uDusk: { value: new THREE.Color(initialTheme.dusk) },
      uHorizon: { value: new THREE.Color(initialTheme.horizon) },
      uDim: { value: stateRef.current.skyDim },
      uTime: { value: 0 },
    };
    skyUniformsRef.current = skyUniforms;

    const skyMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        vertexShader: SKY_VERTEX_SHADER,
        fragmentShader: SKY_FRAGMENT_SHADER,
        uniforms: skyUniforms,
        depthWrite: false,
        depthTest: false,
      })
    );
    skyMesh.frustumCulled = false;
    skyMesh.renderOrder = -10;
    scene.add(skyMesh);

    // 2. Twinkling Starfield
    const starCount = 360;
    const starPositions = new Float32Array(starCount * 3);
    const starPhases = new Float32Array(starCount);
    const starSizes = new Float32Array(starCount);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 28;
      starPositions[i * 3 + 1] = Math.random() * 11 - 2.0;
      starPositions[i * 3 + 2] = -9 - Math.random() * 6;
      starPhases[i] = Math.random() * Math.PI * 2;
      starSizes[i] = Math.random() * 2.8 + 1.2;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('aPhase', new THREE.BufferAttribute(starPhases, 1));
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(starSizes, 1));
    const starUniforms = {
      uTime: { value: 0 },
      uIntensity: { value: initialTheme.starIntensity },
    };
    starUniformsRef.current = starUniforms;
    const stars = new THREE.Points(
      starGeo,
      new THREE.ShaderMaterial({
        vertexShader: STAR_VERTEX_SHADER,
        fragmentShader: STAR_FRAGMENT_SHADER,
        uniforms: starUniforms,
        transparent: true,
        depthWrite: false,
      })
    );
    scene.add(stars);

    // 3. Shooting Star Streak
    const shootGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-1.8, 0.72, 0),
    ]);
    const shootMat = new THREE.LineBasicMaterial({
      color: 0xfff4e2,
      transparent: true,
      opacity: 0,
    });
    const shootingStar = new THREE.Line(shootGeo, shootMat);
    shootingStar.position.set(8, 5, -9);
    scene.add(shootingStar);

    let nextShootTime = 3.5;

    // 4. Lighting for Hardcover Cloth Volumes
    const ambientLight = new THREE.AmbientLight(0xfff4ea, 0.92);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffe7d2, 1.55);
    keyLight.position.set(3.2, 4.5, 7.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa387d9, 0.75);
    rimLight.position.set(-4.5, -2.5, 4.0);
    scene.add(rimLight);

    // 5. 13-Book Rotating Wheel Group
    const wheelGroup = new THREE.Group();
    scene.add(wheelGroup);

    const bookW = 2.05;
    const bookH = 2.05;
    const bookDepth = 0.22;
    const coverThickness = 0.032;

    const records: BookMeshRecord[] = ACTIVITIES.map((activity, index) => {
      const textures = buildBookTextures(activity);
      const root = new THREE.Group();

      const blockMat = new THREE.MeshStandardMaterial({
        map: textures.pages,
        roughness: 0.85,
        metalness: 0.04,
      });
      const backClothMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(activity.clothColor),
        roughness: 0.78,
        metalness: 0.05,
      });
      const spineMat = new THREE.MeshStandardMaterial({
        map: textures.spine,
        roughness: 0.74,
        metalness: 0.08,
      });
      const coverMat = new THREE.MeshStandardMaterial({
        map: textures.cover,
        roughness: 0.68,
        metalness: 0.1,
      });

      // Inner pages + back cover block
      const pagesMesh = new THREE.Mesh(
        new THREE.BoxGeometry(bookW - 0.06, bookH - 0.06, bookDepth - coverThickness),
        [blockMat, spineMat, blockMat, blockMat, blockMat, backClothMat]
      );
      pagesMesh.position.z = -coverThickness * 0.5;
      root.add(pagesMesh);

      // Left spine bar
      const spineMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, bookH, bookDepth + 0.01),
        spineMat
      );
      spineMesh.position.set(-bookW * 0.5 + 0.02, 0, 0);
      root.add(spineMesh);

      // Hinged front cover group (pivots along left spine edge)
      const hingeGroup = new THREE.Group();
      hingeGroup.position.set(-bookW * 0.5, 0, bookDepth * 0.5);

      const frontCover = new THREE.Mesh(
        new THREE.BoxGeometry(bookW, bookH, coverThickness),
        [backClothMat, spineMat, backClothMat, backClothMat, coverMat, blockMat]
      );
      frontCover.position.set(bookW * 0.5, 0, 0);
      frontCover.userData = { bookIndex: index, activityId: activity.id };
      hingeGroup.add(frontCover);
      root.add(hingeGroup);

      // Keep userData on root children for raycasting
      pagesMesh.userData = { bookIndex: index, activityId: activity.id };
      spineMesh.userData = { bookIndex: index, activityId: activity.id };

      wheelGroup.add(root);
      return { id: activity.id, index, root, hingeGroup, coverMat };
    });

    bookRecordsRef.current = records;

    // Raycaster & Interaction Listeners
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      stateRef.current.pointerX = nx;
      stateRef.current.pointerY = ny;

      if (stateRef.current.activeTab !== 'activities' || stateRef.current.openBookId !== null) {
        stateRef.current.hoveredIndex = -1;
        renderer.domElement.style.cursor = 'default';
        return;
      }

      pointerNdc.set(nx, ny);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(wheelGroup.children, true);
      if (hits.length > 0) {
        const hitIdx = hits[0].object.userData?.bookIndex;
        if (typeof hitIdx === 'number') {
          stateRef.current.hoveredIndex = hitIdx;
          renderer.domElement.style.cursor = 'pointer';
          return;
        }
      }
      stateRef.current.hoveredIndex = -1;
      renderer.domElement.style.cursor = 'default';
    };

    const handleClick = (e: MouseEvent) => {
      if (stateRef.current.activeTab !== 'activities' || stateRef.current.openBookId !== null) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(wheelGroup.children, true);
      if (hits.length > 0) {
        const hitIdx = hits[0].object.userData?.bookIndex;
        const actId = hits[0].object.userData?.activityId;
        if (typeof hitIdx === 'number' && typeof actId === 'number') {
          if (hitIdx === stateRef.current.activeIndex) {
            callbacksRef.current.onOpenBook(actId);
          } else {
            callbacksRef.current.onSelectIndex(hitIdx);
          }
        }
      }
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.position.z = w < 768 ? 11.4 : 9.6;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    handleResize();
    window.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('click', handleClick);
    window.addEventListener('resize', handleResize);

    // Notify loader ready after first frame
    let readyFired = false;
    let animFrame = 0;
    const clock = new THREE.Clock();
    const total = ACTIVITIES.length;
    const step = (Math.PI * 2) / total;
    const ringRadius = 4.65;

    const animate = () => {
      animFrame = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      skyUniforms.uTime.value = elapsed;
      skyUniforms.uDim.value = stateRef.current.skyDim;
      starUniforms.uTime.value = reducedMotion ? 0 : elapsed;

      // Subtle camera parallax
      const targetCamX = reducedMotion ? 0 : stateRef.current.pointerX * 0.18;
      const targetCamY = reducedMotion ? 0.1 : 0.1 + stateRef.current.pointerY * 0.12;
      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      // Periodic shooting star
      if (!reducedMotion && SKY_THEMES[stateRef.current.theme].shootingStars) {
        if (elapsed > nextShootTime) {
          nextShootTime = elapsed + 6 + Math.random() * 7;
          shootingStar.position.set(5 + Math.random() * 5, 3 + Math.random() * 3, -9);
          shootMat.opacity = 0.85;
          gsap.to(shootingStar.position, {
            x: shootingStar.position.x - 9,
            y: shootingStar.position.y - 3.6,
            duration: 0.9,
            ease: 'power2.in',
          });
          gsap.to(shootMat, { opacity: 0, duration: 0.9, ease: 'power1.out' });
        }
      }

      // Position wheel group based on active tab (hide completely once below horizon)
      wheelGroup.position.y = stateRef.current.wheelYOffset;
      wheelGroup.position.z = stateRef.current.wheelZOffset;
      wheelGroup.visible = stateRef.current.wheelYOffset > -11.8;

      // Position 13 books along the Nightshelf vertical Ferris ring
      const currentAngle = stateRef.current.wheelAngle;
      records.forEach((rec, i) => {
        const rawOffset = i * step - currentAngle;
        const angle = Math.atan2(Math.sin(rawOffset), Math.cos(rawOffset));
        const absAngle = Math.abs(angle);

        const isSelected = i === stateRef.current.activeIndex;
        const isHovered = i === stateRef.current.hoveredIndex;
        const isOpen = stateRef.current.openBookId === rec.id && stateRef.current.activeTab === 'activities';

        // Selected book slides forward toward viewer; neighbors fan back cleanly
        const forwardPull = Math.max(0, 1 - absAngle / 0.65) * 1.15;
        const openArcZ = isOpen ? 2.65 : 0;
        const openArcX = isOpen ? 0.45 : 0;
        const hoverLift = isHovered && !isOpen ? 0.14 : 0;

        // Vertical shelf curve: active center, neighbors above & below
        const y = -Math.sin(angle) * ringRadius * 0.96 + hoverLift;
        const z = (Math.cos(angle) - 1) * ringRadius * 0.88 + forwardPull + openArcZ;

        rec.root.position.set(openArcX, y, z);

        // Tilt book covers subtly along the wheel curvature
        const tiltX = isOpen ? 0 : angle * 0.48;
        const tiltY = isOpen ? 0.08 : (isHovered ? 0.12 : 0) + (isSelected ? 0 : 0.04);
        rec.root.rotation.x += (tiltX - rec.root.rotation.x) * 0.15;
        rec.root.rotation.y += (tiltY - rec.root.rotation.y) * 0.15;

        // Subtle emissive highlight on hover/selection
        const targetEmissive = isSelected || isHovered ? 0.08 : 0.0;
        rec.coverMat.emissive.setRGB(targetEmissive, targetEmissive * 0.85, targetEmissive * 0.75);

        // Hide books far behind the ring for clean silhouette
        rec.root.visible = absAngle < Math.PI * 0.62;
      });

      renderer.render(scene, camera);

      if (!readyFired) {
        readyFired = true;
        onReady?.();
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onReady]);

  if (webglFailed) {
    return <div className="stage-fallback" aria-hidden="true" />;
  }

  return <div ref={mountRef} className="nightshelf-stage" aria-hidden="true" />;
};
