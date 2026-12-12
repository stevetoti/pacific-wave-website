// Toti Room is served at both addresses; owner-only access is still checked on every request.
const TOTI_ORIGINS = new Set(['https://totiroom.pacificwavedigital.com', 'https://totiroom.vercel.app']);

export function totiOriginAllowed(request: Request) {
  const origin = request.headers.get('origin');
  return !origin || TOTI_ORIGINS.has(origin);
}

export function totiCorsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get('origin');
  return {
    'Access-Control-Allow-Origin': origin && TOTI_ORIGINS.has(origin) ? origin : 'https://totiroom.pacificwavedigital.com',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Cache-Control': 'no-store',
    Vary: 'Origin',
  };
}

export function totiPreflight(request: Request) {
  const origin = request.headers.get('origin');
  return new Response(null, { status: origin && TOTI_ORIGINS.has(origin) ? 204 : 403, headers: totiCorsHeaders(request) });
}
