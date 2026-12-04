export type LogLevel = "info" | "warn" | "error";

export type LogEntry = {
  /** Stable dotted identifier, e.g. `auth.session_check_failed`. */
  event: string;
  level?: LogLevel;
  /** Machine-readable cause, never a free-text message that could carry personal data. */
  code?: string;
};

type Sink = Pick<Console, "info" | "warn" | "error">;

/**
 * Writes one JSON line per event so server logs (Vercel) can be filtered by
 * event and code. Never pass e-mails, passwords, tokens or raw error messages.
 */
export function logEvent({ event, level = "info", code }: LogEntry, sink: Sink = console): void {
  const line = JSON.stringify({
    ts: new Date().toISOString(),
    level,
    event,
    ...(code ? { code } : {}),
  });
  sink[level](line);
}

/** Reduces any thrown value to a short, non-sensitive code (its error name). */
export function errorCode(error: unknown): string {
  if (error instanceof Error && error.name) return error.name;
  return typeof error;
}
