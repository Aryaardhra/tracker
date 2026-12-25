# tracker

A full stack MERN application for managing equipment recorde. Users can create, view, update and delete equipment, track the status and live updates when records changes in another connected tab/session.

FEATURES

. user register and login
. JWT authentication using an HTTP-only accessToken cookie.
. Protected equipment API routes.(n0 admin role)
. Create, view, update, and delete equipment.
. Equipment status tracking: Available, In Use, Maintenance.
. Track who created and last updated each equipment record.
. Real-time equipment updates using Socket.IO.
. Optimistic concurrency using Mongoose versions (__v) and If-Match.
. React Context for shared application state.

Tech Stack

Frontend: React, Vite, React Router, Axios, Socket.IO Client, Tailwind CSS, React Hot Toast.

Backend: Node.js, Express, MongoDB, Mongoose, Socket.IO, JWT, bcrypt, cookie-parser, Joi, Winston.

# Project Structure

tracker/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── socket/
│   ├── utils/
│   ├── server.js
│   └── .env
│
└── client/
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── routes/
    │   ├── socket/
    │   └── main.jsx
    ├── .env
    └── package.json

# Getting Started Without Docker

To get started!

git clone <url>
cd tracker

cd server
npm install

#Configure backend environment variables

PORT=5002
MONGO_URI=
JWT_SECRET=
CLIENT_URL=http://localhost:5173
NODE_ENV=development

# Start the backend

npm run server

# Install frontend dependencies

cd client
npm install

#in .env 


Create frontend/.env:

VITE_API_URL=

# Start the client
npm i
npm run dev