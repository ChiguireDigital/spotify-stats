import dns from 'node:dns';
import 'dotenv/config';

try { dns.setDefaultResultOrder('ipv4first'); } catch {}

function required(name, fallback) {
  const value = process.env[name] || fallback;
  if (value === undefined || value === '') {
    throw new Error(`Falta configurar la variable de entorno ${name}.`);
  }
  return value;
}

function firstDefined(...values) {
  return values.find((value) => value !== undefined && value !== '');
}

export const config = {
  port: Number(process.env.PORT || 3001),
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://127.0.0.1:5173',
  spotify: {
    // Durante la migración se acepta también el Client ID que ya usaba el frontend.
    clientId: required('SPOTIFY_CLIENT_ID', process.env.VITE_SPOTIFY_CLIENT_ID),
    redirectUri: required('SPOTIFY_REDIRECT_URI', 'http://127.0.0.1:3001/api/auth/callback'),
  },
  sessionSecret: required('SESSION_SECRET', 'spotify-stats-local-session-secret'),
  mysql: {
    // Railway's MySQL service uses compact names (MYSQLHOST, MYSQLPORT, ...).
    // Keep the underscore names for local development and support both formats.
    host: firstDefined(process.env.MYSQL_HOST, process.env.MYSQLHOST, '127.0.0.1'),
    port: Number(firstDefined(process.env.MYSQL_PORT, process.env.MYSQLPORT, 3306)),
    database: firstDefined(process.env.MYSQL_DATABASE, process.env.MYSQLDATABASE, 'spotify_stats'),
    user: firstDefined(process.env.MYSQL_USER, process.env.MYSQLUSER, 'root'),
    password: firstDefined(process.env.MYSQL_PASSWORD, process.env.MYSQLPASSWORD, ''),
  },
  gemini: {
    apiKey: process.env.GEMINI_API_KEY || '',
    model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
  },
  tokenEncryptionKey: process.env.TOKEN_ENCRYPTION_KEY || '',
};
