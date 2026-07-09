# Santosh Garments - Backend

Environment variables: copy `.env.example` to `.env` and set values.

Install and run:

```
cd backend
npm install
npm run dev
```

APIs:
- `GET /api/products`
- `POST /api/products` (admin, send `Authorization: Bearer <token>`)
- `POST /api/orders`
- `POST /api/auth/login`

Notes:
- For images, upload to Cloudinary (or similar) and paste the image URL when creating products in the admin UI.
