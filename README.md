# LinkLite — Custom URL Shortener

A full-stack URL shortening application built with **Node.js, Express.js, MongoDB, Mongoose, and EJS**. LinkLite allows users to create short URLs, customize aliases, track link activity, and manage their links through a personalized dashboard.

## Features

- **User Authentication:** Register, login, and logout using JWT-based authentication with HttpOnly cookies.
- **Password Security:** Secure password hashing using bcrypt.
- **URL Shortening:** Generate unique random short IDs for long URLs.
- **Custom Aliases:** Create personalized short links using custom aliases.
- **URL Validation:** Accept only valid HTTP and HTTPS destination URLs.
- **Link Expiration:** Set optional expiration dates for short links.
- **URL Redirection:** Automatically redirect users to the original destination.
- **Click Tracking:** Record visit timestamps and total clicks.
- **Analytics Dashboard:** View individual link analytics and visit history.
- **Link Management:** Edit destinations, update aliases, and delete existing links.
- **User-specific Dashboard:** Manage your own shortened URLs securely.

## Tech Stack

| Category | Technologies |
|---|---|
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Frontend | EJS, HTML, CSS, JavaScript |
| Authentication | JWT, bcryptjs, Cookie-based Authentication |
| Development Tools | Git, GitHub, VS Code, Postman |

## Project Structure

```text
custom-url-shortener/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── public/
│   ├── css/
│   └── js/
├── routes/
├── services/
├── utils/
├── views/
│   ├── auth/
│   ├── dashboard/
│   └── partials/
│
├── .env.example
├── .gitignore
├── app.js
├── server.js
└── package.json
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js 18 or newer
- MongoDB (local installation or MongoDB Atlas)
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/AritraMondal96/Custom_URL_Shortener.git
```

### 2. Navigate to the Project Directory

```bash
cd Custom_URL_Shortener
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory and add:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/custom_url_shortener
JWT_SECRET=your_secure_random_secret
BASE_URL=http://localhost:5000
NODE_ENV=development
```

You can also use `.env.example` as a reference.

**Important:** Never upload your actual `.env` file or expose your JWT secret and database credentials.

### 5. Start MongoDB

If you are using a local MongoDB installation, make sure the MongoDB service is running.

If you are using MongoDB Atlas, configure your Atlas connection string in `MONGODB_URI`.

### 6. Run the Application

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

### 7. Open in Browser

```text
http://localhost:5000
```

Register an account and start creating your short URLs!

## Application Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/register` | Registration page |
| POST | `/register` | Create a new account |
| GET | `/login` | Login page |
| POST | `/login` | Authenticate user |
| POST | `/logout` | Logout user |
| GET | `/dashboard` | User dashboard |
| POST | `/u` | Create a short URL |
| GET | `/:shortId` | Redirect to original URL |
| GET | `/u/manage/:id/edit` | Edit a short URL |
| POST | `/u/manage/:id/edit` | Update a short URL |
| GET | `/u/manage/:id/analytics` | View link analytics |
| POST | `/u/manage/:id/delete` | Delete a short URL |

## Important Notes

- Expired URLs are checked before redirection and return HTTP `410 Gone`.
- MongoDB TTL cleanup runs asynchronously; an expired URL may remain in the database briefly but cannot be used.
- Visit history is stored in the URL document for this learning project.
- `BASE_URL` should match the application's public domain when deployed.
- For production deployment, additional security measures such as CSRF protection, rate limiting, HTTPS, and abuse prevention are recommended.

## Future Improvements

- QR code generation for shortened URLs.
- Advanced analytics and visual reports.
- Custom domain support.
- Cloud deployment.
- Improved link management and filtering.

## Author

**Aritra Mondal**

- GitHub: [@AritraMondal96](https://github.com/AritraMondal96)

---

If you find this project useful, consider giving it a ⭐ on GitHub!