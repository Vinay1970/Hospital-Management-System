🏥 Hospital Management System

A modern Hospital Management System built to manage patients, doctors, appointments, and staff records efficiently using MongoDB.

This system helps clinics and small hospitals digitize operations, improve workflow, and maintain organized digital records.

🚀 Features

Patient Registration & Management

Doctor Management

Appointment Scheduling

Staff Management

Search & Filter Records

RESTful API Structure

Scalable NoSQL Database Design

🛠️ Tech Stack
Technology	Purpose
Node.js	Backend Runtime
Express.js	Web Framework
MongoDB	Database
Mongoose	ODM
JavaScript (ES6)	Application Logic
Visual Studio Code	Development Environment
📂 Project Structure
Hospital-Management-System/
│
├── config/
│   └── db.js
│
├── models/
│   ├── Patient.js
│   ├── Doctor.js
│   ├── Appointment.js
│   └── Staff.js
│
├── routes/
├── controllers/
├── middleware/
├── public/
│
├── server.js
├── package.json
└── README.md
🗄️ Database Design

The project uses document-based collections in MongoDB:

Patients

Doctors

Appointments

Staff

Example Patient Schema
{
  name: String,
  age: Number,
  gender: String,
  contact: String,
  disease: String,
  appointmentDate: Date
}
⚙️ Installation & Setup
1️⃣ Clone Repository
git clone https://github.com/Vinay1970/hospital-management-system.git
cd hospital-management-system
2️⃣ Install Dependencies
npm install
3️⃣ Start MongoDB Server
mongod
4️⃣ Run Application
node server.js

Server runs on:

http://localhost:4000
📌 API Architecture

MVC Pattern

Modular Route Handling

Centralized Database Configuration

Scalable & Maintainable Code Structure

🎯 Project Goals

Replace manual hospital records

Improve appointment management

Ensure structured and scalable data storage

Provide clean backend architecture for future expansion

🔮 Future Enhancements

Role-Based Authentication (JWT)

Admin Dashboard

Cloud Deployment (MongoDB Atlas)

Analytics & Reporting Module

Frontend Integration (MERN Stack)

👨‍💻 Author

Vinay Kumar Saluja
Software Developer – Small Business Solutions
Backend Development | MongoDB | Business Automation

If you want, I can now create:

🔥 A MERN Stack version (with React frontend section)

📊 A MongoDB schema diagram

📄 A Complete Final Year Project Documentation (25–30 pages)

💼 A Freelancer portfolio description

Tell me your next step 🚀