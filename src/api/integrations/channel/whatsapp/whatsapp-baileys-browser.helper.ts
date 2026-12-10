import type { WABrowserDescription } from 'baileys';

const PAIRING_CODE_WEB_BROWSERS = new Set(['Chrome', 'Firefox', 'Edge', 'Opera', 'Safari']);

export type ResolveBaileysBrowserInput = {
  client: string;
  name: string;
  releaseVersion: string;
  isPairingCode: boolean;
};

/** Identidade usada no pareamento por código. Igual ao padrão do Baileys (`Browsers.macOS`). */
const PAIRING_CODE_OS = 'Mac OS';
const PAIRING_CODE_OS_VERSION = '14.4.1';

/**
 * Pareamento por código (`requestPairingCode`): em 2026-12-10 um teste local com
 * `Windows/Chrome` foi recusado no celular e `Mac OS/Chrome` (padrão do Baileys)
 * concluiu o pareamento. Em pareamento, usa identidade Mac OS com versão fixa
 * (não o kernel do host, ex.: WSL). Dentro dessa identidade, preserva browser web
 * suportado e troca Desktop/UWP/Electron por Chrome.
 *
 * QR mantém a tupla configurada (`client`, `name`, `releaseVersion`).
 */
export function resolveBaileysBrowserForConnection(input: ResolveBaileysBrowserInput): WABrowserDescription {
  const { client, name, releaseVersion, isPairingCode } = input;
  if (!isPairingCode) {
    return [client, name, releaseVersion];
  }
  const safeBrowserName = PAIRING_CODE_WEB_BROWSERS.has(name) ? name : 'Chrome';
  return [PAIRING_CODE_OS, safeBrowserName, PAIRING_CODE_OS_VERSION];
}
