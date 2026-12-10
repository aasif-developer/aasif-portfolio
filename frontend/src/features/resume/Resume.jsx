
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Document, Page, pdfjs } from "react-pdf";
import { Download, X } from "lucide-react";

import { resumeData } from "./resumeData";
import "./resume.css";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Configure PDF.js worker for Vite
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

function Resume() {
  const navigate = useNavigate();
  const previewRef = useRef(null);

  const [numPages, setNumPages] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const container = previewRef.current;

    if (!container) return;

    const observer = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  const handleLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setLoading(false);
    setError(false);
  };

  const handleLoadError = () => {
    setLoading(false);
    setError(true);
  };

  const pageWidth = Math.min(
    Math.max(containerWidth - 32, 280),
    900
  );

  return (
    <main className="resume-viewer">
      <header className="resume-toolbar">
        <div className="resume-toolbar-info">
          <h1>{resumeData.title}</h1>
          <p>Resume Preview</p>
        </div>

        <div className="resume-toolbar-actions">
          <a
            href={resumeData.fileUrl}
            download={resumeData.downloadName}
            className="resume-download"
          >
            <Download size={17} />
            <span>Download</span>
          </a>

          <button
            type="button"
            className="resume-close"
            onClick={() => navigate("/")}
            aria-label="Close resume viewer"
          >
            <X size={19} />
            <span>Close</span>
          </button>
        </div>
      </header>

      <section className="resume-preview" ref={previewRef}>
        {loading && !error && (
          <p className="resume-status">Loading your resume...</p>
        )}

        {error && (
          <div className="resume-error">
            <p>Unable to load the resume.</p>
            <a href={resumeData.fileUrl} download>
              Download PDF instead
            </a>
          </div>
        )}

        <Document
          file={resumeData.fileUrl}
          onLoadSuccess={handleLoadSuccess}
          onLoadError={handleLoadError}
          loading={null}
          error={null}
          className="resume-document"
        >
          {Array.from(new Array(numPages), (_, index) => (
            <Page
              key={`page_${index + 1}`}
              pageNumber={index + 1}
              width={pageWidth}
              renderTextLayer
              renderAnnotationLayer
              className="resume-page"
            />
          ))}
        </Document>
      </section>
    </main>
  );
}

export default Resume;
