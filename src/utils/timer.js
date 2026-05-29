// ─── timer.js ─────────────────────────────────────────────────────────────────

/**
 * Returns elapsed seconds since a given ISO start time.
 */
export const getElapsedSeconds = (startTime) =>
  Math.floor((Date.now() - new Date(startTime).getTime()) / 1000);

/**
 * Formats elapsed seconds into a human-readable string.
 * 3661  →  "1h 01m"
 * 125   →  "2m 05s"
 */
export const formatElapsed = (seconds) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${String(m).padStart(2, "0")}m`;
  return `${m}m ${String(s).padStart(2, "0")}s`;
};

/**
 * Formats seconds into HH:MM:SS clock format.
 * 3661  →  "01:01:01"
 */
export const formatClock = (seconds) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
};

/**
 * Calculates the running bill for an active session.
 * Returns { rentalCost, addonCost, total, hours }
 */
export const calculateBill = (startTime, ratePerHour, addons = []) => {
  const elapsed     = getElapsedSeconds(startTime);
  const hours       = elapsed / 3600;
  const rentalCost  = hours * ratePerHour;
  const addonCost   = addons.reduce((sum, a) => sum + (a.price || 0), 0);
  return {
    rentalCost,
    addonCost,
    total: rentalCost + addonCost,
    hours,
    elapsed,
  };
};
