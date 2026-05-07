# AQUA POOL - Project Setup

## Frontend (Vite + React + Tailwind)
1. Navigate to `frontend/`
2. Run `npm install`
3. Run `npm run dev`
4. Deploy on **Vercel**

## Backend (Node + Express + MongoDB + AWS S3)
1. Navigate to `backend/`
2. Run `npm install`
3. Run `npm run seed` to create the initial admin user.
4. Run `npm run dev` to start the server.
5. Deploy on **Render** or **Railway**

## Admin Credentials
- **Email:** `aquapools@admin.com`
- **Password:** `aquapools123`

## Features Implemented
- **Cloud Database:** Integrated with **MongoDB Atlas**.
- **Cloud Storage:** Integrated with **AWS S3** for image hosting.
- **Image Conversion:** Automatic conversion to **WebP** format before uploading to S3.
- **Premium UI:** Dark Blue & Sky Blue theme with custom animations.
- **Admin Dashboard:** Product CRUD with badges (Best Seller, etc.).

## Environment Variables (.env in /backend)
```env
MONGODB_URI=your_mongodb_atlas_uri
PORT=5000
JWT_SECRET=your_secret_key

AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_REGION=ap-south-1
AWS_BUCKET_NAME=aquapools-img
```
