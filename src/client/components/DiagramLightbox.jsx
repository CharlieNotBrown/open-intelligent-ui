import React, { createContext, useContext, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useDiuiSkin } from '../skin.js';

export const LightboxPortalContext = createContext(null);

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

export function DiagramLightbox({ open, title, subtitle, caption, onClose, children }) {
  const portalContainer = useContext(LightboxPortalContext);
  const [skin] = useDiuiSkin();
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!open) return undefined;
    setZoom(1);

    const prevOverflow = typeof document !== 'undefined' ? document.body.style.overflow : '';
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.removeEventListener('keydown', handleKey);
      if (typeof document !== 'undefined') {
        document.body.style.overflow = prevOverflow;
      }
    };
  }, [open, onClose]);

  const portalTarget = portalContainer || (typeof document !== 'undefined' ? document.body : null);
  if (!open || !portalTarget) return null;

  const zoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  const zoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  const zoomReset = () => setZoom(1);

  return createPortal(
    <div
      className="diui-lightbox-backdrop"
      data-diui-skin={portalContainer ? undefined : skin}
      role="dialog"
      aria-modal="true"
      aria-label={title || '放大预览'}
      onClick={() => onClose?.()}
    >
      <div className="diui-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="diui-lightbox-header">
          <div className="diui-title-group">
            {title ? <h3 className="diui-title">{title}</h3> : null}
            {subtitle ? <span className="diui-subtitle">{subtitle}</span> : null}
          </div>
          <div className="diui-lightbox-tools">
            <button
              type="button"
              className="diui-chip"
              onClick={zoomOut}
              disabled={zoom <= MIN_ZOOM}
              aria-label="缩小"
            >
              −
            </button>
            <span className="diui-lightbox-zoom-val">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              className="diui-chip"
              onClick={zoomIn}
              disabled={zoom >= MAX_ZOOM}
              aria-label="放大"
            >
              +
            </button>
            <button type="button" className="diui-chip" onClick={zoomReset}>
              适应
            </button>
            <button
              type="button"
              className="diui-chip diui-lightbox-close"
              onClick={() => onClose?.()}
              aria-label="关闭"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="diui-lightbox-body">
          <div
            className="diui-lightbox-stage"
            style={{ width: `${Math.round(zoom * 100)}%` }}
          >
            {children}
          </div>
        </div>

        {caption ? <div className="diui-lightbox-caption">{caption}</div> : null}
      </div>
    </div>,
    portalTarget,
  );
}
