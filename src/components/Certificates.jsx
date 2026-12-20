import { lazy, Suspense, useEffect, useRef, useState } from "react";

const PdfViewer = lazy(() => import("./PdfViewer"));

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

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (selectedCertificate) dialogRef.current?.showModal();
  }, [selectedCertificate]);

  return (
    <section
      id="certificates"
      className="section"
      aria-labelledby="certificates-heading"
    >
      <div className="container">
        <h2 id="certificates-heading" className="headline-2 mb-3 reveal-up">
          Certificates
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          {certificateGroups.map(({ organization, certificates }) => (
            <div
              key={organization}
              className="rounded-2xl bg-zinc-800/50 p-5 ring-1 ring-inset ring-zinc-50/5 reveal-up"
            >
              <h3 className="text-xl font-medium">{organization}</h3>

              <ul className="mt-4 grid gap-3">
                {certificates.map((certificate) => (
                  <li key={certificate.title}>
                    <article className="flex flex-col gap-3 rounded-xl bg-zinc-900/60 p-4 ring-1 ring-inset ring-zinc-50/5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <h4 className="font-medium">{certificate.title}</h4>
                        <p className="mt-1 text-sm text-zinc-400">
                          Earned {certificate.earned}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setSelectedCertificate({
                            ...certificate,
                            organization,
                          })
                        }
                        aria-label={`Preview PDF: ${certificate.title}`}
                        className="btn btn-outline shrink-0"
                      >
                        Preview PDF
                        <span
                          className="material-symbols-outlined"
                          aria-hidden="true"
                        >
                          visibility
                        </span>
                      </button>
                    </article>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="certificate-preview-title"
        data-lenis-prevent
        onClose={() => setSelectedCertificate(null)}
        className="fixed inset-0 m-auto h-[90dvh] max-h-[60rem] w-[94vw] max-w-6xl overflow-hidden rounded-2xl border border-zinc-50/10 bg-zinc-950 p-0 text-zinc-50 shadow-2xl"
      >
        {selectedCertificate && (
          <div className="flex h-full flex-col">
            <header className="flex flex-col gap-4 border-b border-t-2 border-t-purple-400 border-zinc-50/10 bg-zinc-900 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-purple-400/10 text-purple-300 ring-1 ring-inset ring-purple-300/20">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    workspace_premium
                  </span>
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-purple-300">
                    Certificate · {selectedCertificate.organization}
                  </p>
                  <h1
                    id="certificate-preview-title"
                    className="mt-1 text-lg font-semibold leading-snug sm:text-xl"
                  >
                    {selectedCertificate.title}
                  </h1>
                  <p className="mt-1 text-sm text-zinc-400">
                    Earned {selectedCertificate.earned}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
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
