import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

interface PdfCanvasPreviewProps {
  src: string;
  title: string;
  compact?: boolean;
  onZoomDataUrl?: (dataUrl: string, caption: string) => void;
}

export const PdfCanvasPreview: React.FC<PdfCanvasPreviewProps> = ({
  src,
  title,
  compact = true,
  onZoomDataUrl,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErrorMsg(null);
    setPageNumber(1);

    const loadingTask = pdfjsLib.getDocument({ url: src });
    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          void doc.cleanup();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setErrorMsg('Unable to render inline PDF preview.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
      void loadingTask.destroy();
    };
  }, [src]);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current || !containerRef.current) return;

    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;

    pdfDoc.getPage(pageNumber).then((page) => {
      if (cancelled || !canvasRef.current || !containerRef.current) return;

      const baseViewport = page.getViewport({ scale: 1 });
      const availableWidth = Math.max(260, containerRef.current.clientWidth - 16);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssScale = availableWidth / baseViewport.width;
      const viewport = page.getViewport({ scale: cssScale * dpr });

      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
      canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

      renderTask = page.render({ canvas, canvasContext: ctx, viewport });
      renderTask.promise.catch(() => {
        // Ignore cancellation errors on rapid page switch
      });
    });

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdfDoc, pageNumber, compact]);

  const handleZoom = () => {
    if (!canvasRef.current || !onZoomDataUrl) return;
    try {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      onZoomDataUrl(dataUrl, `${title} (Page ${pageNumber} of ${numPages})`);
    } catch {
      // Ignore tainted canvas if any
    }
  };

  return (
    <div ref={containerRef} className="pdf-canvas-shell">
      <div
        className={`pdf-canvas-viewport ${compact ? 'is-compact' : 'is-tall'}`}
        onClick={handleZoom}
        role={onZoomDataUrl ? 'button' : undefined}
        tabIndex={onZoomDataUrl ? 0 : undefined}
        title={onZoomDataUrl ? 'Click to inspect full page' : undefined}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleZoom();
        }}
      >
        {loading && <div className="pdf-status">Rendering PDF page…</div>}
        {errorMsg && <div className="pdf-status">{errorMsg}</div>}
        <canvas
          ref={canvasRef}
          style={{
            display: loading || errorMsg ? 'none' : 'block',
            margin: '0 auto',
            borderRadius: '6px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.16)',
          }}
        />
      </div>

      {numPages > 0 && (
        <div className="pdf-canvas-controls">
          <button
            type="button"
            className="live-preview-link"
            disabled={pageNumber <= 1}
            style={{ opacity: pageNumber <= 1 ? 0.45 : 1 }}
            onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
            aria-label="Previous PDF page"
          >
            <ChevronLeft size={12} /> Prev
          </button>

          <span className="pdf-page-indicator">
            Page {pageNumber} of {numPages}
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {onZoomDataUrl && (
              <button
                type="button"
                className="live-preview-link"
                onClick={handleZoom}
                aria-label="Zoom PDF page"
              >
                <Maximize2 size={11} />
              </button>
            )}
            <button
              type="button"
              className="live-preview-link"
              disabled={pageNumber >= numPages}
              style={{ opacity: pageNumber >= numPages ? 0.45 : 1 }}
              onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
              aria-label="Next PDF page"
            >
              Next <ChevronRight size={12} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
