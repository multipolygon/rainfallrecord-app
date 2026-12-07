/* global process */

// Build-time flags, set in .env (or GitHub secrets).
// On by default: only an explicit 0, false, no or off turns a flag off.
const isOn = (value) => !['0', 'false', 'no', 'off'].includes(String(value || '1').toLowerCase());

export const DISABLE_SIGN_UP = isOn(process.env.DISABLE_SIGN_UP);
export const DISABLE_NEW_LOCATIONS = isOn(process.env.DISABLE_NEW_LOCATIONS);

export const NO_SIGN_UP_NOTE = 'This app is no longer taking new sign-ups.';
export const NO_NEW_LOCATIONS_NOTE = 'New record-sheets can no longer be created.';
