"use client";

import { useEffect } from "react";

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

/** Route-level error boundary: tells the user what happened and lets them retry. */
export default function ErrorPage({ error, retry }: Readonly<ErrorPageProps>) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    error instanceof Error && "digest" in error && typeof error.digest === "string"
      ? error.digest
      : undefined;

  return (
    <main id="contenu" className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-16 sm:px-8">
      <div role="alert" className="border-l-4 border-stop bg-surface p-6">
        <h1 className="text-3xl font-semibold text-foreground">La page n’a pas pu s’afficher</h1>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          Un incident est survenu pendant le chargement. Réessayez ; si le problème continue,
          revenez dans quelques minutes.
        </p>
        {digest ? (
          <p className="mt-3 text-sm text-muted">
            Référence de l’incident : <code>{digest}</code>
          </p>
        ) : null}
      </div>
      <div className="mt-8">
        <button
          type="button"
          onClick={() => retry()}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-sm bg-brand px-5 text-base font-semibold text-on-brand transition-colors duration-200 hover:bg-machine-900"
        >
          Réessayer
        </button>
      </div>
    </main>
  );
}
