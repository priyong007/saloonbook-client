# SalonBook – Salon & Barber Service Booking Platform

SalonBook is a full-stack salon and barber service booking platform that allows customers to explore salon services, book appointments, manage their profiles, and make online payments. Administrators can manage services and appointments through a dedicated dashboard.

## 🌐 Live Website

[Visit SalonBook](https://saloonbook-frontend.vercel.app/)

##  Important Features

### Customer Features
- User registration and login with Better Auth.
- Browse available salon and barber services.
- Search and filter services.
- View detailed service information, including price and duration.
- Book appointments by selecting a date and time slot.
- View and manage personal appointments.
- Cancel pending appointments.
- Update personal profile information.
- Pay for confirmed appointments securely through Stripe.
- View payment status.

### Admin Features
- Secure admin dashboard.
- Create, update, and delete services.
- Activate or deactivate services.
- Manage salon service information, including images, prices, and durations.
- View and manage customer appointments.
- Approve or confirm appointments.
- Manage appointment statuses.

##  Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Better Auth
- JWT Authentication

### Payment Integration
- Stripe Checkout

### Deployment
- Vercel (Frontend)

##  Installation Instructions

Follow these steps to set up the project locally.

### 1. Clone the Client Repository

```bash
git clone YOUR_CLIENT_REPOSITORY_URL
```

### 2. Navigate to the Client Directory

```bash
cd salonBook-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Clone the Server Repository

Open another terminal and clone the backend repository:

```bash
git clone YOUR_SERVER_REPOSITORY_URL
```

### 5. Navigate to the Server Directory

```bash
cd YOUR_SERVER_PROJECT_DIRECTORY
```

### 6. Install Backend Dependencies

```bash
npm install
```

## 🚀 How to Run the Project Locally

### Frontend

Navigate to the frontend project directory and run:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:3000
```

### Backend

Navigate to the backend project directory and run:

```bash
npm run dev
```

The backend API will run at:

```text
http://localhost:5000
```

Make sure MongoDB is configured and both frontend and backend environment variables are properly set before starting the application.

##  Required Environment Variables

Create a `.env` file in the backend directory and a `.env` or `.env.local` file in the frontend directory.

### Frontend Environment Variables

```env
NEXT_PUBLIC_API_BASE_URL=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

### Backend Environment Variables

```env
PORT=
MONGODB_URI=
DB_NAME=
JWT_SECRET=
STRIPE_SECRET_KEY=
FRONTEND_URL=
```

**Note:** Never commit actual secret keys, database credentials, or sensitive environment variable values to GitHub.

##  Repository Links

- **Client Repository:** https://github.com/priyong007/saloonbook-client
- **Server Repository:** https://github.com/priyong007/saloonbook-server

## 👨‍💻 Author

Developed as a full-stack salon and barber service booking platform using modern web technologies.

