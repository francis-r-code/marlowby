"use client";

import { useId, useRef, useState } from "react";

export default function PlanCheckoutButton({
  plan,
  price,
}: {
  plan: string;
  price: string;
}) {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [confirmed, setConfirmed] = useState(false);

  function closeDialog() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="mt-7 block w-full rounded-lg bg-terracotta px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-terracotta-dark"
      >
        Choose {plan}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}
        onClose={() => {
          formRef.current?.reset();
          setConfirmed(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
        className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-rule bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/60"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-terracotta">{plan} plan — {price}/month</p>
              <h2 id={`${id}-title`} className="mt-2 text-2xl font-bold">
                {confirmed ? "Order confirmed" : "Complete your order"}
              </h2>
            </div>
            <button
              type="button"
              onClick={closeDialog}
              className="rounded bg-terracotta px-3 py-2 text-sm font-semibold text-white transition hover:bg-terracotta-dark"
            >
              Close
            </button>
          </div>
          <p id={`${id}-description`} className="mt-3 text-sm leading-6 text-copy-muted">
            {confirmed
              ? "Your checkout is complete.": ""}
          </p>

          {confirmed ? (
            <div>
              <p className="mt-5 rounded-lg bg-wash p-4 text-sm leading-6">
                This was a preview only. Nothing was sent or saved, and no real
                order or payment was made.
              </p>
              <button
                type="button"
                onClick={closeDialog}
                className="mt-6 w-full rounded-lg bg-terracotta px-4 py-3 font-bold text-white hover:bg-terracotta-dark"
              >
                Done
              </button>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={(event) => {
                event.preventDefault();
                setConfirmed(true);
              }}
              className="mt-5 space-y-4"
            >
              <p className="rounded-lg bg-wash p-4 text-sm leading-6">
                Demo: No information is collected, sent,
                or saved, and no charge will be made.
              </p>
              <label className="block text-sm font-semibold">
                Name
                <input
                  type="text"
                  autoComplete="off"
                  required
                  placeholder="Alex Example"
                  className="mt-1 block w-full rounded-lg border border-rule bg-card px-3 py-2 font-normal"
                />
              </label>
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
                className="w-full rounded-lg bg-terracotta px-4 py-3 font-bold text-white hover:bg-terracotta-dark"
              >
                Place order
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
