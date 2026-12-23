// Load .env before Nest evaluates module-level constants.
import 'dotenv/config';

const secret = process.env.JWT_SECRET;
if (!secret) {
  throw new Error('JWT_SECRET belum diset di environment variable');
}

export const JWT_SECRET = secret;
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '1d';
