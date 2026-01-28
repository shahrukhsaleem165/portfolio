# Personal Portfolio MERN Stack

This is a high-end personal portfolio website built with the MERN stack (MongoDB, Express, React, Node.js).

## Features
- **Responsive Design**: Fully responsive for all devices.
- **Dynamic Content**: Manage projects, skills, experience via Admin Dashboard.
- **Authentication**: Secure Admin Login.
- **Contact Form**: Integrated with backend (and email service ready).
- **Animations**: Smooth transitions using Framer Motion.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion.
- **Backend**: Node.js, Express, MongoDB, Mongoose.

## Getting Started

### Prerequisites
- Node.js installed.
- MongoDB installed or a MongoDB Atlas URI.

### Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    ```

2.  **Server Setup**
    ```bash
    cd server
    npm install
    ```
    - Create a `.env` file in `server/` with:
      ```
      PORT=5000
      MONGO_URI=your_mongodb_connection_string
      JWT_SECRET=your_jwt_secret
      ```
    - Start the server:
      ```bash
      npm start
      ```

3.  **Client Setup**
    ```bash
    cd client
    npm install
    ```
    - Start the client:
      ```bash
      npm run dev
      ```

## Folder Structure
- `client/`: Frontend React application.
- `server/`: Backend API.

## Deployment

### Backend (Render)
1.  Connect your GitHub repo to Render.
2.  Select `server` as the root directory.
3.  Build Command: `npm install`
4.  Start Command: `node index.js`
5.  Add Environment Variables from `.env`.

### Frontend (Vercel)
1.  Connect your GitHub repo to Vercel.
2.  Select `client` as the root directory.
3.  Build Command: `npm run build`
4.  Output Directory: `dist`
5.  Add Environment Variables if needed.

