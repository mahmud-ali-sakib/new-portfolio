import { Document, Page } from "react-pdf";
import PropTypes from "prop-types";
import "./pdfWorker";

// First page of the PDF, drawn as a small preview.
const CertificateThumb = ({ file }) => (
  <Document
    file={file}
    loading={<div className="size-full motion-safe:animate-pulse bg-zinc-200" />}
    error={
      <div className="grid size-full place-items-center bg-zinc-800 text-sm text-zinc-400">
        Preview unavailable
      </div>
    }
  >
    <Page
      pageNumber={1}
      width={640}
      renderTextLayer={false}
      renderAnnotationLayer={false}
      className="[&_canvas]:!h-auto [&_canvas]:!w-full"
    />
  </Document>
);

CertificateThumb.propTypes = {
  file: PropTypes.string.isRequired,
};

export default CertificateThumb;