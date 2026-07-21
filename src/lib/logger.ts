type LogMeta = Record<string, unknown>;

function timestamp() {
  return new Date().toISOString();
}

export function logInfo(event: string, meta: LogMeta = {}) {
  console.log(JSON.stringify({ level: "info", event, time: timestamp(), ...meta }));
}

export function logWarn(event: string, meta: LogMeta = {}) {
  console.warn(JSON.stringify({ level: "warn", event, time: timestamp(), ...meta }));
}

export function logError(event: string, error: unknown, meta: LogMeta = {}) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(JSON.stringify({ level: "error", event, time: timestamp(), message, ...meta }));
}
