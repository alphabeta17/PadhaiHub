# PadhaiHub backend

The Express API stores registered accounts in `data/users.json`. Passwords are hashed with bcrypt before they are written.

Set `FRONTEND_URL`, a `SESSION_SECRET` of at least 32 characters, and `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, and `SMTP_FROM` in `Backend/.env`. Signup sends an email code that expires after 10 minutes. Then run:

```sh
npm install
npm run dev
```

The API listens on port 4000 by default. Account routes are `/api/auth/register`, `/api/auth/verify-registration`, `/api/auth/forgot-password`, `/api/auth/reset-password`, `/api/auth/login`, `/api/auth/me`, and `/api/auth/logout`.



