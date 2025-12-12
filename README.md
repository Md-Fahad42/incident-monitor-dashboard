## Day 1 Progress

- Initialized project structure:

  - Created `frontend/` using React + Vite
  - Created `backend/` using Node.js + Express with an industry-standard `src` architecture

- Configured backend environment:

  - Added `.env` setup
  - Installed backend dependencies: express, axios, cors, mongoose, dotenv, node-cron, nodemailer
  - Added nodemon for auto-restart during development

- Established base backend setup:
  - Implemented `src/server.js` with Express app initialization
  - Added core middlewares (CORS, JSON parser)
  - Added server listener and verified backend runs on port 5000

The foundational setup for both frontend and backend is complete.

## 📌 Day 2 — Backend & Database Setup (Summary)

Added MongoDB Atlas connection using Mongoose and environment variables.

Created a database schema to store monitoring logs (URL, status, latency, timestamp).

Built controller functions to fetch the latest monitoring entry and the full log history.

Added clean REST routes to expose these endpoints under /api/status.

Inserted a test record and verified the APIs through Thunder Client.

👉 Backend is now fully connected to MongoDB and capable of saving + retrieving monitoring data.

![alt text](image-1.png)
