/**
 * Simple, zero-cost feature flagging system powered by environment variables.
 * Allows safe dark-launching and instant kill-switches.
 */

// If env is missing, it returns the fallback value.
const getFlag = (key: string, _fallback: boolean): boolean => {
  if (typeof process === 'undefined') return _fallback;
  const val = process.env[key];
  if (val === 'true') return true;
  if (val === 'false') return false;
  return _fallback;
};

export const FLAGS = {
  // Turn off backend processing instantly if load fails
  ENABLE_SCAN_SUBMISSION: getFlag('NEXT_PUBLIC_FLAG_ENABLE_SCAN_SUBMISSION', true),
  // Set to false for production database connectivity by default
  MOCK_DB_MODE: getFlag('NEXT_PUBLIC_FLAG_MOCK_DB', false),
  // Used to test error boundaries manually
  FORCE_CRASH_MODE: getFlag('NEXT_PUBLIC_FLAG_FORCE_CRASH', false),
};
