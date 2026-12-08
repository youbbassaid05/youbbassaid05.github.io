const ROUTE_SECRET = "yb-portfolio-9x7k-2026";

const computeChecksum = (bytes: Uint8Array): number => {
  let hash = 0x811c9dc5;
  for (let i = 0; i < bytes.length; i++) {
    hash ^= bytes[i];
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0) & 0xff;
};

const keyStreamByte = (index: number, seed: number): number => {
  const secretChar = ROUTE_SECRET.charCodeAt(index % ROUTE_SECRET.length);
  const mixed = (secretChar * (index + 17) + seed * 31 + (index << 3)) & 0xff;
  return mixed ^ ((seed >> (index % 5)) & 0xff);
};

const toBase64Url = (bytes: Uint8Array): string => {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
};

const fromBase64Url = (token: string): Uint8Array | null => {
  if (!/^[A-Za-z0-9_-]+$/.test(token)) {
    return null;
  }
  const padded = token.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((token.length + 3) % 4);
  try {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
};

export const encodeRoute = (payload: string): string => {
  const plainBytes = new TextEncoder().encode(payload);
  const checksum = computeChecksum(plainBytes);
  const output = new Uint8Array(plainBytes.length + 1);

  output[0] = checksum ^ 0x5a;
  for (let i = 0; i < plainBytes.length; i++) {
    output[i + 1] = plainBytes[i] ^ keyStreamByte(i, checksum);
  }

  return toBase64Url(output);
};

export const decodeRoute = (token: string): string | null => {
  const raw = fromBase64Url(token);
  if (!raw || raw.length < 2) {
    return null;
  }

  const checksum = raw[0] ^ 0x5a;
  const plainBytes = new Uint8Array(raw.length - 1);

  for (let i = 0; i < plainBytes.length; i++) {
    plainBytes[i] = raw[i + 1] ^ keyStreamByte(i, checksum);
  }

  if (computeChecksum(plainBytes) !== checksum) {
    return null;
  }

  try {
    return new TextDecoder().decode(plainBytes);
  } catch {
    return null;
  }
};

export const getProjectsPath = (): string => `/${encodeRoute("projects")}`;

export const getProjectDetailsPath = (slug: string): string =>
  `/${encodeRoute(`project:${slug}`)}`;
