# MagicBricks Clone

A full-stack property listing web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js). 
This project serves as a dynamic MagicBricks clone featuring role-based access, comprehensive property management, and advanced search filtering.

## 🚀 Features

### For Buyers
- **Authentication**: JWT-based auth (Sign Up/Log In).
- **Advanced Search**: Search for properties by city, price brackets, property type, and BHK.
- **Favorites**: Save properties to view them later.
- **Property Details**: View image galleries, property locations, mapped amenities, and contact sellers.

### For Sellers
- **Property Management**: Post property listings by providing intricate details (BHK, bathrooms, furnishing status).
- **Media Uploads**: Seamless image uploads powered by Cloudinary and Multer.

### For Admins
- **Moderation Panel**: Approve or reject property listings to maintain platform quality.
- **User Management**: View and remove registered users.

---

## 🛠 Tech Stack

- **Frontend**: React.js (Vite), Tailwind CSS, React Router DOM, Axios, Context API
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB
- **File Storage**: Cloudinary

---

## 📋 Setup Instructions

Follow these steps to run the application locally on your machine.

### Prerequisites

- Node.js installed (v16+)
- MongoDB installed locally or a MongoDB Atlas URI
- Cloudinary Account (for image uploads)

### 1. Clone the repository & project structure

The project is divided into two separate directories: `/frontend` and `/backend`.

### 2. Backend Setup

1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Copy the provided `.env.example` into a `.env` file and fill in your details:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/magicbricks_clone
   JWT_SECRET=your_jwt_secret_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_cloudinary_key
   CLOUDINARY_API_SECRET=your_cloudinary_secret
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup

1. Open a *new* terminal window and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. The frontend is pre-configured to proxy `/api` requests to `http://localhost:5000` inside `vite.config.js`. You don't need a `.env` for the frontend in local development unless deploying.
4. Start the frontend Vite development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to `http://localhost:5173`.

---

## 📖 API Documentation

The backend exposes a RESTful API running primarily on `/api`.

### Auth Routes (`/api/auth`)
- `POST /register`: Register a new user (`name`, `email`, `password`, `phone`, `role`).
- `POST /login`: Log in existing user (`email`, `password`) - Returns JWT.
- `GET /profile`: Fetch authorized user profile.

### Property Routes (`/api/properties`)
- `GET /`: Fetch all available approved properties. Accepts query params (`city`, `minPrice`, `maxPrice`, `type`, `bhk`, `sort`, `pageNumber`).
- `GET /:id`: Fetch a single property by ID.
- `POST /`: Create a property (Seller/Admin only, accepts `multipart/form-data` for images).
- `GET /my-properties`: Fetch properties posted by the authenticated seller.

### User Routes (`/api/users`)
- `GET /favorites`: Get a buyer's saved properties list.
- `POST /favorites/:propertyId`: Toggle saving/removing a target property from favorites.

### Admin Routes (`/api/admin`)
- `GET /users`: Fetch all platform users.
- `DELETE /users/:id`: Remove a user from the platform (Admins cannot be deleted).
- `GET /properties`: Fetch all properties including pending requests.
- `PUT /properties/:id/status`: Update the status of a property (`Available`, `Rejected`, `Sold`).

---

## 🙌 Design Decisions
- **Modularity**: Extracted layouts, pages, and components dynamically.
- **Context over Redux**: Selected React Context to manage the auth global state natively, keeping the setup lightweight.
- **Form Data**: Standard HTTP json bodies couldn't handle images; adapted the frontend code to explicitly wrap standard parameters within `FormData` objects for Multer parsing.

Enjoy building your property empire!
