import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ButtonOutline } from "./Button";

const PdfViewer = lazy(() => import("./PdfViewer"));

const Hero = () => {
  const [isCvPreviewOpen, setIsCvPreviewOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (isCvPreviewOpen) dialogRef.current?.showModal();
  }, [isCvPreviewOpen]);

  return (
    <section className="pt-28 lg:pt-36" id="home">
      <div className="container items-center lg:grid lg:grid-cols-2  lg:gap-10">
        <div>
          <div className="flex items-center gap-3">
            <figure className="img-box w-9 h-9 rounded-lg ">
              <img
                src="/images/avatar-1.jpg"
                width={40}
                height={40}
                alt=""
                className="img-cover"
              />
            </figure>

            <div className="flex items-center gap-1.5 text-zinc-400 text-sm tracking-wide">
              <span className="relative w-2 h-2 rounded-full bg-emerald-400 ">
                <span className="absolute inset-0 rounded-full bg-emerald-400 motion-safe:animate-ping"></span>
              </span>
              Available for work
            </div>
          </div>

          <h2 className="headline-1 max-w-[15ch] sm:max-w-[20ch] lg:max-w-[15ch] mt-5 mb-8 lg:mb-10 ">
            Building Scalable Modern Websites for the Future
          </h2>

          <div className="flex items-center gap-3 ">
            <button
              type="button"
              onClick={() => setIsCvPreviewOpen(true)}
              className="btn btn-primary"
            >
              Preview CV
              <span className="material-symbols-outlined" aria-hidden="true">
                visibility
              </span>
            </button>

            <ButtonOutline
              href="#about"
              label="Scroll Down"
              icon="arrow_downward"
            />
          </div>
        </div>

        <div className="hidden lg:block">
          <figure className="w-full max-w-[480px] ml-auto bg-gradient-to-t from-purple-400 via-25% via-purple-400/40 to-65% rounded-[60px] overflow-hidden">
            <img
              src="/images/hero-banner.png"
              width={656}
              height={800}
              alt=""
              className="w-full"
            />
          </figure>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="cv-preview-title"
        data-lenis-prevent
        onClose={() => setIsCvPreviewOpen(false)}
        onClick={(event) =>
          event.target === dialogRef.current && dialogRef.current.close()
        }
        className="fixed inset-0 m-auto h-[90dvh] max-h-[60rem] w-[94vw] max-w-6xl overflow-hidden rounded-2xl border border-zinc-50/10 bg-zinc-950 p-0 text-zinc-50 shadow-2xl"
      >
        {isCvPreviewOpen && (
          <div className="flex h-full flex-col">
            <header className="flex flex-col gap-4 border-b border-t-2 border-t-purple-400 border-zinc-50/10 bg-zinc-900 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-purple-400/10 text-purple-300 ring-1 ring-inset ring-purple-300/20">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    description
                  </span>
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-purple-300">
                    CV preview
                  </p>
                  <h1
                    id="cv-preview-title"
                    className="mt-1 text-lg font-semibold leading-snug sm:text-xl"
                  >
                    Curriculum Vitae
                  </h1>
                  <p className="mt-1 text-sm text-zinc-400">Resume · PDF</p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
                <a
                  href="/Resume.pdf"
                  download
                  className="btn btn-primary"
                >
                  Download CV
                  <span className="material-symbols-outlined" aria-hidden="true">
                    download
                  </span>
                </a>
                <form method="dialog">
                  <button
                    type="submit"
                    autoFocus
                    aria-label="Close CV preview"
                    className="menu-btn"
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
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
              <PdfViewer key="/Resume.pdf" file="/Resume.pdf" />
            </Suspense>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default Hero;
