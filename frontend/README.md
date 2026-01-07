# React + Vite

# Project Overview

The Web-Based Attendance Tracking System is a full-stack MERN application designed to help teachers or administrators manage student attendance efficiently.

The system allows users to:

Add and manage student records

Mark attendance for students by date

Store attendance data securely in a database

View attendance records and summaries

This project demonstrates the complete flow of a MERN application, including frontend–backend communication, RESTful APIs, and database integration.


# Technologies Used
Frontend:-

React.js – Component-based UI development

Vite – Fast development server and build tool

Tailwind CSS – Modern and responsive UI styling

Axios – HTTP client for API communication


Backend:-

Node.js – JavaScript runtime

Express.js – REST API framework

MongoDB – NoSQL database

Mongoose – ODM for MongoDB

CORS – Cross-origin request handling



# Setup Instructions
🔹 Prerequisites

Make sure you have the following installed:

Node.js (v16 or above)

MongoDB (running locally)

npm


# Backend Setup
cd backend
npm install
node server.js

If successful, you will see:
MongoDB Connected
Server running on port 5000

# Frontend Setup
cd frontend
npm install
npm run dev

Open your browser and visit:
http://localhost:5173


# API Endpoints
Student APIs:-

{
"studentId": "S001",
"name": "Ali"
}

Attendance APIs:-

[
{
"studentId": "<student_object_id>",
"date": "2026-01-07",
"status": "Present"
}
]

# Database Design
Student Collection

studentId (String, Unique)

name (String)

Attendance Collection

studentId (ObjectId – reference to Student)

date (String)

status (Present / Absent)









This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
