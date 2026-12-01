# EventHive API

EventHive is an event management and booking REST API built with Node.js, Express.js, TypeScript, and PostgreSQL. It provides user authentication, role-based access control, event management, and booking functionality.

## Live Deployment

- **Live API URL:** Add your deployed API URL
- **Interview Video:** Add your interview video link

## Technologies Used

- Node.js
- Express.js
- TypeScript
- Express.js
- PostgreSQL
- JSON Web Token (JWT)
- bcrypt
- dotenv

## Features

- User signup and login
- JWT-based authentication
- Refresh token functionality
- Role-based authorization
- Event creation, retrieval, updating, and deletion
- Booking creation and retrieval
- Booking cancellation
- Organizer and attendee roles

## Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd eventhive
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
DATABASE_URL=your_postgresql_database_url
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_refresh_token_secret
```

### 5. Run the Development Server

```bash
npm run dev
```

Server URL:

```text
http://localhost:5000
```

## Environment Variables

Create a `.env.example` file:

```env
PORT=
DATABASE_URL=
JWT_SECRET=
JWT_REFRESH_SECRET=
```

**Note:** Never commit your actual `.env` file or expose sensitive credentials.

---

# API Documentation

**Base URL:**

```text
/api/v1
```

## 1. Authentication APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/auth/signup` | Public | Register a new user |
| POST | `/api/v1/auth/login` | Public | Login user |
| GET | `/api/v1/auth/users` | Not specified | Retrieve users |
| POST | `/api/v1/auth/refresh-token` | Not specified | Generate a new access token |

## 2. Event APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/events` | Organizer | Create a new event |
| GET | `/api/v1/events` | Public | Retrieve all events |
| GET | `/api/v1/events/:id` | Public | Retrieve a single event |
| PATCH | `/api/v1/events/:id` | Organizer | Update an event |
| DELETE | `/api/v1/events/:id` | Organizer | Delete an event |

## 3. Booking APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/bookings` | Organizer, Attendee | Create a booking |
| GET | `/api/v1/bookings` | Organizer, Attendee | Retrieve bookings |
| PATCH | `/api/v1/bookings/:id/cancel` | Organizer, Attendee | Cancel a booking |

---

## Authentication

Protected endpoints require a valid JWT access token in the request header.

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## User Roles

| Role | Description |
|---|---|
| Organizer | Can manage events and access permitted booking operations |
| Attendee | Can access permitted booking operations |

## Standard API Response Format

### Success Response

```json
{
  "success": true,
  "message": "Operation description",
  "data": {}
}
```

### Error Response

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    {
      "field": "name",
      "message": "Name is required"
    }
  ]
}
```

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Successful operation |
| 201 | Resource created successfully |
| 400 | Bad Request / Validation Error |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource Not Found |
| 409 | Conflict |
| 500 | Internal Server Error |

---

## Author

**Mezba Morsalin**

- GitHub: https://github.com/Mezba-Morsalin
- LinkedIn: https://www.linkedin.com/in/mezba-morsalin/
- Portfolio: https://mezba-portfolio.vercel.app