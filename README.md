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



