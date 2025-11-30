# API Documentation

Base URL: `{{API_URL}}` (example `http://localhost:5000/api`)

## Auth

### POST /api/auth/register
- Fields (multipart/form-data): `name`, `email`, `phone`, `address`, `state`, `city`, `country`, `pincode`, `profile_image` (file), `password`
- Validation:
  - name min 3 chars
  - email valid + unique
  - phone 10-15 digits (optional)
  - pincode 4-10 digits (optional)
  - password min 6 chars + at least 1 number
- Response: `user`, `accessToken`, `refreshToken`

### POST /api/auth/login
- Body (json): `identifier` (email or phone), `password`
- Response: `user`, `accessToken` (1h), `refreshToken` (7d)

### POST /api/auth/refresh
- Body: `{ refreshToken }`
- Response: `{ accessToken, refreshToken }` (refresh rotation)

### POST /api/auth/logout
- Protected (requires Authorization header)
- Clears refresh token on server for user

## Users (Admin only)

All `/api/users` endpoints require `Authorization: Bearer <accessToken>` header. Role must be `admin`.

### GET /api/users
- Query params: `page`, `limit`, `search`, `state`, `city`, `sortBy`, `sortDir`
- Response: `{ total, page, limit, users }`

### GET /api/users/:id
- Returns user object (password omitted)

### PUT /api/users/:id
- Admin can update user fields. Accepts multipart/form-data for `profile_image`.
- If `password` provided it will be hashed; otherwise password unchanged.

### DELETE /api/users/:id
- Deletes a user


Security notes:
- Passwords hashed with bcrypt
- JWT used for access + refresh tokens
- Helmet, CORS and compression enabled
- Refresh token rotation implemented in-memory (replace with DB/Redis in production)

