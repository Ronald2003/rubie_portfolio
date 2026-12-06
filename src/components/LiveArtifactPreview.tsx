import React, { useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Film,
  Globe,
  Image as ImageIcon,
  Maximize2,
  Play,
  Presentation,
} from 'lucide-react';
import { ActivityArtifact } from '../data/portfolioData';
import { LightboxImage } from './MediaLightbox';
import { PdfCanvasPreview } from './PdfCanvasPreview';

interface LiveArtifactPreviewProps {
  artifacts: ActivityArtifact[];
  compact?: boolean;
  onInspectImages: (images: LightboxImage[], startIndex: number) => void;
}

export const LiveArtifactPreview: React.FC<LiveArtifactPreviewProps> = ({
  artifacts,
  compact = true,
  onInspectImages,
}) => {
  const [liveEmbedIdx, setLiveEmbedIdx] = useState<number | null>(null);

  useEffect(() => {
    setLiveEmbedIdx(null);
  }, [artifacts]);

  const allImages: LightboxImage[] = [];
  artifacts.forEach((art) => {
    if (art.kind === 'image') {
      allImages.push({ src: art.src, caption: art.caption });
    } else if (art.kind === 'image-pair') {
      allImages.push({ src: art.beforeSrc, caption: `${art.beforeLabel} — ${art.caption}` });
      allImages.push({ src: art.afterSrc, caption: `${art.afterLabel} — ${art.caption}` });
    }
  });

  const openPhoto = (src: string) => {
    const idx = Math.max(
      0,
      allImages.findIndex((i) => i.src === src)
    );
    onInspectImages(allImages, idx);
  };

  const imageArtifacts = artifacts.filter(
    (a): a is Extract<ActivityArtifact, { kind: 'image' | 'image-pair' }> =>
      a.kind === 'image' || a.kind === 'image-pair'
  );
  const nonImageArtifacts = artifacts.filter(
    (a) => a.kind !== 'image' && a.kind !== 'image-pair'
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {imageArtifacts.length > 0 && (
        <div className="live-preview-box">
          <div className="live-preview-header">
            <span className="live-preview-badge">
              <ImageIcon size={13} />
              Live Visual Preview
            </span>
            <button
              type="button"
              className="live-preview-link"
              onClick={() => openPhoto(allImages[0]?.src ?? '')}
            >
              <Maximize2 size={11} /> Zoom
            </button>
          </div>
          <div className="live-preview-thumbs">
            {imageArtifacts.map((art, i) => {
              if (art.kind === 'image') {
                return (
                  <button
                    key={`${art.src}-${i}`}
                    type="button"
                    className="thumb-btn"
                    onClick={() => openPhoto(art.src)}
                    title="Click to inspect full image"
                  >
                    <img src={art.src} alt={art.alt} />
                    {imageArtifacts.length > 1 && (
                      <span className="thumb-label">Photo {i + 1}</span>
                    )}
                  </button>
                );
              }
              return (
                <React.Fragment key={`pair-${i}`}>
                  <button
                    type="button"
                    className="thumb-btn"
                    onClick={() => openPhoto(art.beforeSrc)}
                    title="Inspect Original Photo"
                  >
                    <img src={art.beforeSrc} alt={art.beforeLabel} />
                    <span className="thumb-label">{art.beforeLabel}</span>
                  </button>
                  <button
                    type="button"
                    className="thumb-btn"
                    onClick={() => openPhoto(art.afterSrc)}
                    title="Inspect AI-Generated Image"
                  >
                    <img src={art.afterSrc} alt={art.afterLabel} />
                    <span className="thumb-label">{art.afterLabel}</span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}

      {nonImageArtifacts.map((art, idx) => {
        if (art.kind === 'pdf') {
          return (
            <div key={`pdf-${idx}`} className="live-preview-box">
              <div className="live-preview-header">
                <span className="live-preview-badge">
                  <FileText size={13} />
                  {art.pageCountLabel}
                </span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <a
                    className="live-preview-link"
                    href={art.src}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={11} /> Fullscreen
                  </a>
                  <a className="live-preview-link" href={art.src} download>
                    <Download size={11} /> PDF
                  </a>
                </div>
              </div>
              <PdfCanvasPreview
                src={art.src}
                title={art.title}
                compact={compact}
                onZoomDataUrl={(dataUrl, caption) =>
                  onInspectImages([{ src: dataUrl, caption }], 0)
                }
              />
            </div>
          );
        }

        if (art.kind === 'google-slides') {
          const showingLive = liveEmbedIdx === idx || !art.previewImage;
          return (
            <div key={`slides-${idx}`} className="live-preview-box">
              <div className="live-preview-header">
                <span className="live-preview-badge">
                  <Presentation size={13} />
                  Google Slides Preview
                </span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {art.previewImage && (
                    <button
                      type="button"
                      className="live-preview-link"
                      onClick={() => setLiveEmbedIdx(showingLive ? null : idx)}
                    >
                      {showingLive ? 'Snapshot' : 'Interact Live'}
                    </button>
                  )}
                  <a
                    className="live-preview-link"
                    href={art.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={11} /> Open Slides
                  </a>
                </div>
              </div>

              {showingLive ? (
                <div className={`live-iframe-wrap ${compact ? '' : 'is-tall'}`}>
                  <iframe src={art.embedUrl} title={art.title} allowFullScreen />
                </div>
              ) : (
                <div className={`snapshot-preview-wrap ${compact ? '' : 'is-tall'}`}>
                  <img
                    src={art.previewImage}
                    alt={art.title}
                    onClick={() =>
                      onInspectImages([{ src: art.previewImage!, caption: art.title }], 0)
                    }
                  />
                  <button
                    type="button"
                    className="snapshot-live-btn"
                    onClick={() => setLiveEmbedIdx(idx)}
                  >
                    <Play size={12} /> Interact Live
                  </button>
                </div>
              )}
            </div>
          );
        }

        if (art.kind === 'google-drive') {
          const showingLive = liveEmbedIdx === idx || !art.previewImage;
          return (
            <div key={`drive-${idx}`} className="live-preview-box">
              <div className="live-preview-header">
                <span className="live-preview-badge">
                  <Film size={13} />
                  Advocacy Video Preview
                </span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {art.previewImage && (
                    <button
                      type="button"
                      className="live-preview-link"
                      onClick={() => setLiveEmbedIdx(showingLive ? null : idx)}
                    >
                      {showingLive ? 'Poster' : 'Play Live'}
                    </button>
                  )}
                  <a
                    className="live-preview-link"
                    href={art.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={11} /> Open in Drive
                  </a>
                </div>
              </div>

              {showingLive ? (
                <div className={`live-iframe-wrap ${compact ? '' : 'is-tall'}`}>
                  <iframe
                    src={art.embedUrl}
                    title={art.title}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className={`snapshot-preview-wrap ${compact ? '' : 'is-tall'}`}>
                  <img
                    src={art.previewImage}
                    alt={art.title}
                    onClick={() => setLiveEmbedIdx(idx)}
                  />
                  <button
                    type="button"
                    className="snapshot-live-btn"
                    onClick={() => setLiveEmbedIdx(idx)}
                  >
                    <Play size={12} /> Play Live Preview
                  </button>
                </div>
              )}
            </div>
          );
        }

        if (art.kind === 'external-app') {
          const showingLive = liveEmbedIdx === idx || !art.previewImage;
          return (
            <div key={`app-${idx}`} className="live-preview-box">
              <div className="live-preview-header">
                <span className="live-preview-badge">
                  <Globe size={13} />
                  Cookery 7 Lesson Lab
                </span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {art.previewImage && (
                    <button
                      type="button"
                      className="live-preview-link"
                      onClick={() => setLiveEmbedIdx(showingLive ? null : idx)}
                    >
                      {showingLive ? 'Snapshot' : 'Interact Live'}
                    </button>
                  )}
                  <a
                    className="live-preview-link"
                    href={art.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={11} /> Open App
                  </a>
                </div>
              </div>

              {showingLive ? (
                <div className={`live-iframe-wrap ${compact ? '' : 'is-tall'}`}>
                  <iframe
                    src={art.url}
                    title={art.title}
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  />
                </div>
              ) : (
                <div className={`snapshot-preview-wrap ${compact ? '' : 'is-tall'}`}>
                  <img
                    src={art.previewImage}
                    alt={art.title}
                    onClick={() =>
                      onInspectImages([{ src: art.previewImage!, caption: art.title }], 0)
                    }
                  />
                  <button
                    type="button"
                    className="snapshot-live-btn"
                    onClick={() => setLiveEmbedIdx(idx)}
                  >
                    <Play size={12} /> Interact Live
                  </button>
                </div>
              )}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
};
