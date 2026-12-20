import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";


pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

const PdfViewer = ({ file }) => {
  const viewerRef = useRef(null);
  const [viewerWidth, setViewerWidth] = useState(0);
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [zoom, setZoom] = useState(0.75);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return undefined;

    const observer = new ResizeObserver(([entry]) => {
      setViewerWidth(entry.contentRect.width);
    });

    observer.observe(viewer);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="flex items-center justify-between gap-2 border-b border-zinc-50/10 bg-zinc-900 px-3 py-2 sm:px-5">
        <p className="hidden text-xs font-semibold uppercase tracking-wider text-zinc-400 sm:block">
          PDF preview
        </p>

        <div className="flex items-center gap-1" role="group" aria-label="Page navigation">
          <button
            type="button"
            className="menu-btn size-9 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Previous page"
            disabled={pageNumber <= 1}
            onClick={() => setPageNumber((current) => current - 1)}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_left
            </span>
          </button>
          <span
            className="min-w-20 text-center text-sm tabular-nums text-zinc-300"
            aria-live="polite"
          >
            Page {pageNumber} of {numPages || "—"}
          </span>
          <button
            type="button"
            className="menu-btn size-9 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Next page"
            disabled={!numPages || pageNumber >= numPages}
            onClick={() => setPageNumber((current) => current + 1)}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1" role="group" aria-label="Zoom controls">
          <button
            type="button"
            className="menu-btn size-9 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Zoom out"
            disabled={zoom <= 0.5}
            onClick={() =>
              setZoom((current) => Math.max(0.5, current - 0.25))
            }
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              remove
            </span>
          </button>
          <span className="min-w-12 text-center text-sm tabular-nums text-zinc-300">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            className="menu-btn size-9 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Zoom in"
            disabled={zoom >= 2}
            onClick={() => setZoom((current) => Math.min(2, current + 0.25))}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              add
            </span>
          </button>
        </div>
      </div>

      <div
        ref={viewerRef}
        className="pdf-preview-stage flex min-h-0 flex-1 justify-center overflow-auto p-4 sm:p-8"
        role="region"
        aria-label="PDF pages"
        tabIndex={0}
      >
        <Document
          file={file}
          className="flex min-h-full w-max min-w-full justify-center"
          onLoadSuccess={({ numPages: totalPages }) => {
            setNumPages(totalPages);
            setPageNumber(1);
          }}
          loading={
            <div
              aria-busy="true"
              className="flex w-full flex-col items-center gap-4 pt-4"
            >
              <div
                aria-hidden="true"
                className="aspect-[1.4] w-full max-w-4xl rounded-lg border border-zinc-50/10 bg-zinc-800 motion-safe:animate-pulse"
              />
              <p className="text-sm text-zinc-400">Preparing PDF preview…</p>
            </div>
          }
          error={
            <div
              role="alert"
              className="m-auto flex max-w-md items-center gap-3 rounded-xl border border-red-300/20 bg-zinc-900 p-5 text-zinc-200"
            >
              <span className="material-symbols-outlined text-red-300" aria-hidden="true">
                error
              </span>
              <div>
                <p className="font-medium">Preview unavailable</p>
                <p className="mt-1 text-sm text-zinc-400">
                  Download the original PDF to view this document.
                </p>
              </div>
            </div>
          }
        >
          {viewerWidth > 0 && (
            <div className="my-auto h-fit w-fit rounded-lg bg-white p-2 ring-1 ring-black/10">
              <Page
                pageNumber={pageNumber}
                width={Math.min(viewerWidth, 1200)}
                scale={zoom}
              />
            </div>
          )}
        </Document>
      </div>
    </>
  );
};

PdfViewer.propTypes = {
  file: PropTypes.string.isRequired,
};

export default PdfViewer;
