/**
 * JWT Utility Functions
 * Decode, extract role, check expiry, and find tokens in API responses.
 * Ported from the vanilla JS clinic project.
 */

/**
 * Safely decodes a JWT token payload without external libraries.
 * @param {string} token - The raw JWT token string.
 * @returns {object|null} Decoded JSON payload, or null if invalid.
 */
export function decodeJwt(token) {
  if (!token || typeof token !== 'string') return null;

  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const pad = base64.length % 4;
    if (pad) base64 += '='.repeat(4 - pad);

    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );

    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

/**
 * Extracts the user role from a JWT payload.
 * Supports ASP.NET Core Identity role claims.
 * @param {string} token
 * @returns {string|string[]|null}
 */
export function extractRoleFromToken(token) {
  const payload = decodeJwt(token);
  if (!payload) return null;

  const aspNetRoleClaim =
    'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';

  return payload[aspNetRoleClaim] || payload.role || payload.roles || null;
}

/**
 * Checks if a JWT token is expired based on the 'exp' claim.
 * @param {string} token
 * @returns {boolean}
 */
export function isTokenExpired(token) {
  const payload = decodeJwt(token);
  if (!payload || !payload.exp) return false;
  return payload.exp < Math.floor(Date.now() / 1000);
}

// --- Token extraction from diverse ASP.NET response shapes ---

function isLikelyToken(str) {
  if (typeof str !== 'string' || str.length < 20) return false;
  return str.split('.').length === 3 || str.startsWith('ey');
}

function deepFindJwt(obj, depth = 0) {
  if (!obj || depth > 3) return null;
  if (typeof obj === 'string' && isLikelyToken(obj)) return obj.trim();
  if (typeof obj !== 'object') return null;

  for (const val of Object.values(obj)) {
    if (typeof val === 'string' && isLikelyToken(val)) return val.trim();
    if (typeof val === 'object' && val !== null) {
      const found = deepFindJwt(val, depth + 1);
      if (found) return found;
    }
  }
  return null;
}

/**
 * Extracts JWT token from diverse ASP.NET Core response schemas.
 * Supports PascalCase, camelCase, wrapped ApiResponse, and plain strings.
 * @param {any} res - The API response data.
 * @returns {string|null}
 */
export function extractTokenFromResponse(res) {
  if (!res) return null;

  // 1. Direct string response
  if (typeof res === 'string') {
    const cleaned = res.trim().replace(/^["']|["']$/g, '');
    if (isLikelyToken(cleaned)) return cleaned;
  }

  if (typeof res !== 'object') return null;

  // 2. Direct property candidates
  const directKeys = [
    'token', 'Token', 'accessToken', 'AccessToken',
    'jwtToken', 'JwtToken', 'jwt', 'Jwt', 'JWT',
    'bearerToken', 'BearerToken', 'tokenString', 'TokenString',
    'idToken', 'IdToken', 'access_token',
  ];

  for (const key of directKeys) {
    const val = res[key];
    if (typeof val === 'string' && val.trim().length > 0) return val.trim();
  }

  // 3. Wrapped in common C# ApiResponse / Result wrappers
  const wrapperKeys = [
    'data', 'Data', 'result', 'Result', 'value', 'Value',
    'payload', 'Payload', 'response', 'Response', 'content', 'Content',
  ];

  for (const wrapKey of wrapperKeys) {
    const wrapped = res[wrapKey];
    if (!wrapped) continue;

    if (typeof wrapped === 'string') {
      const cleaned = wrapped.trim().replace(/^["']|["']$/g, '');
      if (isLikelyToken(cleaned)) return cleaned;
    } else if (typeof wrapped === 'object') {
      for (const key of directKeys) {
        const val = wrapped[key];
        if (typeof val === 'string' && val.trim().length > 0) return val.trim();
      }
    }
  }

  // 4. Deep search fallback
  return deepFindJwt(res);
}
