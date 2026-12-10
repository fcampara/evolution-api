/**
 * Máximo de códigos de pareamento gerados automaticamente por fluxo.
 * Evita que deixar a tela aberta dispare `429 rate-overlimit` no WhatsApp.
 */
export const PAIRING_CODE_MAX_ATTEMPTS = 3;

export function shouldRequestPairingCode(qrcodeCount: number): boolean {
  return qrcodeCount >= 1 && qrcodeCount <= PAIRING_CODE_MAX_ATTEMPTS;
}

/**
 * Snapshot devolvido por `GET /instance/connect` (getter `qrCode`).
 * `rateLimited` precisa estar aqui: sem ele a API Seagende nunca recebe o 429
 * e continua pollando até o timeout de «não gerou o código a tempo».
 */
export function toQrCodeSnapshot(qrcode: {
  count?: number;
  pairingCode?: string;
  base64?: string;
  code?: string;
  rateLimited?: boolean;
}) {
  return {
    pairingCode: qrcode.pairingCode,
    code: qrcode.code,
    base64: qrcode.base64,
    count: qrcode.count,
    ...(qrcode.rateLimited ? { rateLimited: true } : {}),
  };
}

export function isPairingRateLimitError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }
  const err = error as {
    statusCode?: unknown;
    data?: unknown;
    message?: unknown;
    output?: { statusCode?: unknown };
  };

  if (err.output?.statusCode === 429 || err.data === 429 || err.statusCode === 429) {
    return true;
  }

  if (typeof err.message === 'string' && /rate-overlimit|429/i.test(err.message)) {
    return true;
  }

  return false;
}
