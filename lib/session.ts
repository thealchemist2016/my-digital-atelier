import { SessionOptions } from 'iron-session';

export const sessionOptions: SessionOptions = {
  password: process.env.SECRET_COOKIE_PASSWORD as string,
  cookieName: 'my-digital-atelier-session',
  // secure: true should be used in production (HTTPS) but can be false for development
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
  },
};
