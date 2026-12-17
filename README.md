# LinkLite — Custom URL Shortener

A full-stack URL shortener built with Node.js, Express, MongoDB, Mongoose and EJS.

## Features
- Register, login and logout (JWT in an HttpOnly cookie; passwords hashed with bcrypt)
- Generate random short IDs or reserve a custom alias
- Validate destination URLs (HTTP/HTTPS only)
- Optional expiry date; expired links return HTTP 410
- Redirect tracking with visit timestamps
- Authenticated dashboard, link deletion and per-link analytics

## Requirements
- Node.js 18 or newer
- MongoDB local service or a MongoDB Atlas connection string

## Setup in VS Code
1. Extract the project and open the `custom-url-shortener` folder in VS Code.
2. Open the integrated terminal and run:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and update the values:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/custom_url_shortener
   JWT_SECRET=use_a_random_secret_at_least_32_characters_long
   BASE_URL=http://localhost:5000
   NODE_ENV=development
   ```
   For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string. Keep `.env` private; never commit it.
4. Make sure MongoDB is running (if using local MongoDB).
5. Start the app:
   ```bash
   npm run dev
   ```
   Or use `npm start`.
6. Open `http://localhost:5000`, create an account, and shorten a URL.

## Routes
| Method | Route | Purpose |
|---|---|---|
| GET | `/register` | Registration page |
| POST | `/register` | Create account |
| GET | `/login` | Login page |
| POST | `/login` | Authenticate |
| POST | `/logout` | Clear login cookie |
| GET | `/dashboard` | User dashboard |
| POST | `/u` | Create short URL (login required) |
| GET | `/u/:shortId` | Record visit and redirect |
| GET | `/u/manage/:id/edit` | Edit a link (owner only) |
| POST | `/u/manage/:id/edit` | Save link changes (owner only) |
| GET | `/u/manage/:id/analytics` | View link analytics (owner only) |
| POST | `/u/manage/:id/delete` | Delete link (owner only) |

## Important implementation notes
- The app checks `expiresAt` before redirecting. MongoDB TTL cleanup is asynchronous, so an expired record may remain in the database briefly while still being unusable.
- Visit history is stored as an array for learning/demo purposes. For a high-traffic production service, move click events into a separate collection and aggregate them to avoid unbounded document growth.
- This starter app uses cookie-based JWT authentication. For a public production deployment, add CSRF protection, rate limiting, HTTPS, stronger abuse detection, and request logging.
- `BASE_URL` must match the public domain when deployed, including the protocol and without a trailing slash.
