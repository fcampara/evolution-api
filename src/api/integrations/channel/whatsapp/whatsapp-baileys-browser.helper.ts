import type { WABrowserDescription } from 'baileys';

const PAIRING_CODE_WEB_BROWSERS = new Set(['Chrome', 'Firefox', 'Edge', 'Opera', 'Safari']);

export type ResolveBaileysBrowserInput = {
  client: string;
  name: string;
  releaseVersion: string;
  isPairingCode: boolean;
};

/**
 * WhatsApp pairing code (`requestPairingCode`) rejects Desktop/UWP/Electron
 * companion platform IDs (`companion_platform_id = 7|8`). Keep configured
 * browser tuple for QR login, but coerce non-web browser names (e.g. `Desktop`)
 * to `Chrome` when pairing by phone number.
 */
export function resolveBaileysBrowserForConnection(input: ResolveBaileysBrowserInput): WABrowserDescription {
  const { client, name, releaseVersion, isPairingCode } = input;
  if (!isPairingCode) {
    return [client, name, releaseVersion];
  }
  const safeBrowserName = PAIRING_CODE_WEB_BROWSERS.has(name) ? name : 'Chrome';
  return [client, safeBrowserName, releaseVersion];
}
