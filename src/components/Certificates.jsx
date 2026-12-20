import { lazy, Suspense, useEffect, useRef, useState } from "react";

const PdfViewer = lazy(() => import("./PdfViewer"));
const CertificateThumb = lazy(() => import("./CertificateThumb"));

const certificateGroups = [
  {
    organization: "HackerRank",
    certificates: [
      {
        title: "Frontend Developer (React)",
        earned: "Dec 17, 2026",
        href: "/frontend_developer_react%20certificate.pdf",
      },
      {
        title: "Software Engineer",
        earned: "Nov 7, 2026",
        href: "/software_engineer%20certificate.pdf",
      },
    ],
  },
  {
    organization: "Coddy",
    certificates: [
      {
        title: "JavaScript Fundamentals",
        earned: "Sep 11, 2026",
        href: "/javascript%20certificate.pdf",
      },
      {
        title: "JavaScript Introduction to TypeScript",
        earned: "Nov 7, 2026",
        href: "/typescript%20certificate.pdf",
      },
    ],
  },
];

// Flat list, newest first. The issuer is just a label now, not a wrapper card.
const allCertificates = certificateGroups
  .flatMap(({ organization, certificates }) =>
    certificates.map((c) => ({ ...c, organization })),
  )
  .sort((a, b) => new Date(b.earned) - new Date(a.earned));

const filters = ["All", ...certificateGroups.map((g) => g.organization)];

// Only start loading a PDF when its tile is close to the screen.
const useNearViewport = () => {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, near];
};

const CertificateTile = ({ certificate, onOpen }) => {
  const [ref, near] = useNearViewport();

  return (
    <li className="reveal-up">
      <button
        type="button"
        onClick={() => onOpen(certificate)}
        aria-label={`Open ${certificate.title} certificate`}
        className="group block w-full text-left focus-visible:outline-none"
      >
        <div
          ref={ref}
          className="aspect-[1.414/1] overflow-hidden rounded-lg bg-zinc-200 ring-1 ring-zinc-50/10 transition-shadow duration-300 group-hover:ring-2 group-hover:ring-purple-400 group-focus-visible:ring-2 group-focus-visible:ring-purple-400"
        >
          {near && (
            <Suspense fallback={null}>
              <CertificateThumb file={certificate.href} />
            </Suspense>
          )}
        </div>

        <h3 className="mt-3 font-medium">{certificate.title}</h3>
        <p className="mt-0.5 text-sm text-zinc-400">
          {certificate.organization}, earned {certificate.earned}
        </p>
      </button>
    </li>
  );
};

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [filter, setFilter] = useState("All");
  const dialogRef = useRef(null);

  useEffect(() => {
    if (selectedCertificate) dialogRef.current?.showModal();
  }, [selectedCertificate]);

  const visible = allCertificates.filter(
    (c) => filter === "All" || c.organization === filter,
  );

  return (
    <section
      id="certificates"
      className="section"
      aria-labelledby="certificates-heading"
    >
      <div className="container">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="certificates-heading" className="headline-2 reveal-up">
            Certificates
          </h2>

          <div
            role="group"
            aria-label="Filter by issuer"
            className="flex gap-1 rounded-full bg-zinc-800/60 p-1 ring-1 ring-inset ring-zinc-50/5"
          >
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
                className={`rounded-full px-4 py-1.5 text-sm transition-colors duration-300 ${
                  filter === name
                    ? "bg-zinc-50 text-zinc-950"
                    : "text-zinc-400 hover:text-zinc-50"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {visible.map((certificate) => (
            <CertificateTile
              key={certificate.href}
              certificate={certificate}
              onOpen={setSelectedCertificate}
            />
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="certificate-preview-title"
        data-lenis-prevent
        onClose={() => setSelectedCertificate(null)}
        // Clicking the dimmed backdrop closes the dialog
        onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
        className="fixed inset-0 m-auto h-[90dvh] max-h-[60rem] w-[94vw] max-w-6xl overflow-hidden rounded-2xl border border-zinc-50/10 bg-zinc-950 p-0 text-zinc-50 shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {selectedCertificate && (
          <div className="flex h-full flex-col">
            <header className="flex items-center justify-between gap-4 border-b border-zinc-50/10 bg-zinc-900 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <h1
                  id="certificate-preview-title"
                  className="truncate text-lg font-semibold leading-snug"
                >
                  {selectedCertificate.title}
                </h1>
                <p className="text-sm text-zinc-400">
                  {selectedCertificate.organization}, earned{" "}
                  {selectedCertificate.earned}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={selectedCertificate.href}
                  download
                  className="btn btn-primary"
                >
                  Download PDF
                  <span
                    className="material-symbols-outlined"
                    aria-hidden="true"
                  >
                    download
                  </span>
                </a>
                <form method="dialog">
                  <button
                    type="submit"
                    autoFocus
                    aria-label="Close certificate preview"
                    className="menu-btn"
                  >
                    <span
                      className="material-symbols-outlined"
                      aria-hidden="true"
                    >
                      close
                    </span>
                  </button>
                </form>
              </div>
            </header>

            <Suspense
              fallback={
                <div className="flex min-h-0 flex-1 items-center justify-center bg-zinc-900 text-sm text-zinc-400">
                  Loading PDF viewer…
                </div>
              }
            >
              <PdfViewer
                key={selectedCertificate.href}
                file={selectedCertificate.href}
              />
            </Suspense>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default Certificates;