"use client";

import { useId, useRef, useState } from "react";

export default function UnsubscribeButton() {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [submitted, setSubmitted] = useState(false);

  function closeDialog() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="inline-flex shrink-0 rounded-lg bg-terracotta px-5 py-3 font-bold text-white transition hover:bg-terracotta-dark"
      >
        Unsubscribe
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}
        onClose={() => setSubmitted(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
        className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-rule bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/60"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id={`${id}-title`} className="text-2xl font-bold">
              {submitted ? "Preview complete" : "Unsubscribe"}
            </h2>
            <button
              type="button"
              onClick={closeDialog}
              className="rounded border border-rule px-3 py-2 text-sm font-semibold hover:bg-wash"
            >
              Close
            </button>
          </div>
          <p id={`${id}-description`} className="mt-3 text-sm leading-6 text-copy-muted">
            {submitted
              ? "Nothing was changed. This demo does not cancel subscriptions."
              : "Enter your email to preview the unsubscribe flow."}
          </p>

          {submitted ? (
            <p role="status" className="mt-5 rounded-lg bg-wash p-4 text-sm leading-6">
              Demo only: no information was sent or saved, and no subscription was changed.
            </p>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
              className="mt-5 space-y-4"
            >
              <p className="rounded-lg bg-wash p-4 text-sm leading-6">
                Demo: nothing will be sent or saved, and your subscription will not be changed.
              </p>
              <label className="block text-sm font-semibold">
                Email
                <input
                  type="email"
                  autoComplete="off"
                  required
                  placeholder="alex@example.com"
                  className="mt-1 block w-full rounded-lg border border-rule bg-card px-3 py-2 font-normal"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-lg bg-terracotta px-4 py-3 font-bold text-white transition hover:bg-terracotta-dark"
              >
                Continue
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
