"use client";

import { useEffect, useRef, useState } from "react";
import { Download, ExternalLink, FileText, X } from "lucide-react";

type ResumePreviewProps = {
  resumePath: string;
  fileName: string;
};

export function ResumePreview({ resumePath, fileName }: ResumePreviewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();

    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        data-cursor-view
        data-cursor-label="PDF"
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)]/70 px-5 py-2.5 text-sm font-medium text-[var(--foreground)] transition-[border-color,background-color,color] duration-200 hover:border-[var(--accent-border)] hover:bg-[var(--hover-surface)]"
      >
        <FileText size={15} className="text-[var(--accent)]" aria-hidden="true" />
        <span>Resume</span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
        aria-labelledby="resume-preview-title"
        data-lenis-prevent
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-hidden border-[var(--line)] bg-[var(--surface)] p-0 text-[var(--foreground)] shadow-2xl shadow-black/60 backdrop:bg-black/75 backdrop:backdrop-blur-sm sm:m-auto sm:h-[min(92dvh,1000px)] sm:w-[min(92vw,900px)] sm:rounded-xl sm:border"
      >
        {open && (
          <div className="flex h-full flex-col">
            <header className="flex items-center justify-between gap-3 border-b border-[var(--line-soft)] px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5 sm:pt-3">
              <h2
                id="resume-preview-title"
                className="truncate font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]"
              >
                Resume preview
              </h2>
              <div className="flex items-center gap-2">
                <a
                  href={resumePath}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open resume in new tab"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] px-3 text-xs font-medium text-[var(--foreground)] transition hover:border-[var(--accent-border)] hover:bg-[var(--hover-surface)] sm:px-3.5"
                >
                  <ExternalLink size={13} aria-hidden="true" />
                  <span className="hidden sm:inline">Open in new tab</span>
                </a>
                <a
                  href={resumePath}
                  download={fileName}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 text-xs font-semibold text-[var(--accent-ink)] transition hover:brightness-95"
                >
                  <Download size={13} aria-hidden="true" /> Download
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close resume preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--muted)] transition hover:bg-[var(--hover-surface)] hover:text-[var(--foreground)]"
                >
                  <X size={16} />
                </button>
              </div>
            </header>

            <div className="relative flex-1 bg-[var(--background)]">
              <object
                data={`${resumePath}#view=FitH`}
                type="application/pdf"
                aria-label="Resume PDF"
                className="h-full w-full"
              >
                <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
                  <p className="max-w-sm text-sm leading-6 text-[var(--muted)]">
                    Your browser can&apos;t display the PDF inline. Open it in a
                    new tab or download it instead.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={resumePath}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--hover-surface)]"
                    >
                      <ExternalLink size={14} /> Open
                    </a>
                    <a
                      href={resumePath}
                      download={fileName}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)]"
                    >
                      <Download size={14} /> Download
                    </a>
                  </div>
                </div>
              </object>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
