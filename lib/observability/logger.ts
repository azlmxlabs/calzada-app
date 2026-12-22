/**
 * The structured logging of the application.
 *
 * The logs never carry personal data and never carry secrets (principle III). The
 * public landing page writes no log at all: it reads nothing and accepts nothing.
 */
type Level = "info" | "warn" | "error";

function write(level: Level, message: string, context?: Record<string, unknown>) {
  const entry = {
    time: new Date().toISOString(),
    level,
    message,
    ...(context ? { context } : {})
  };
  console.log(JSON.stringify(entry));
}

export const logger = {
  info: (message: string, context?: Record<string, unknown>) => write("info", message, context),
  warn: (message: string, context?: Record<string, unknown>) => write("warn", message, context),
  error: (message: string, context?: Record<string, unknown>) => write("error", message, context)
};
