**Dayflow – Human Resource Management System (HRMS)**

Dayflow is a full-stack, role-based Human Resource Management System (HRMS) engineered to manage real-world HR operations including authentication, attendance tracking, leave workflows, payroll visibility, and employee profile management.

Built for the Odoo Hackathon, the project prioritizes clean architecture, strong relational database design, and scalable SaaS engineering practices.

**🚀 Core Capabilities**
Authentication & Access Control

Secure Sign Up and Sign In using JWT-based authentication with role-based access control for Admin / HR and Employee users. Includes input validation and graceful error handling.

**Employee Experience**

Employees access a dedicated dashboard to:

Check in daily and view attendance (daily / weekly)

Apply for leave (Paid / Sick / Casual)

Track leave request status (Pending / Approved / Rejected)

View payroll details (read-only)

View and update limited profile information

**Admin / HR Experience**

Admins and HR officers can:

Access an admin dashboard

View all employees

Monitor attendance records

Approve or reject leave requests

View payroll data across employees

Operate through role-protected routes and APIs

**🧱 System Architecture**

Frontend (React + Material UI)
→ Backend API (Node.js + Express)
→ Relational Database (MySQL)

**Design Focus**

Clear separation of concerns

Normalized relational database schema

Modular backend (routes, controllers, middleware)

Frontend service-layer abstraction

No Backend-as-a-Service dependencies

**🛠️ Technology Stack**

**Frontend**
React, Material UI (MUI), Axios, React Router

**Backend**
Node.js, Express.js, JWT, bcrypt

**Database**
MySQL with foreign-key-driven relational design

**▶️ Run Locally**
**Prerequisites**

Node.js (v18+), MySQL, npm

**Backend**

Install dependencies

Start the server
Runs on: http://localhost:5000

**Frontend**

Install dependencies

Start the development server
Runs on: http://localhost:3000

**🔐 Demo Credentials**

**Admin / HR**
Email: vasanth.kumar@dayflow.com

Password: Password@123

**Employee**
Email: indra.reddy@dayflow.com

Password: Password@123

**✅ Why This Project Stands Out**

Strong relational database design

Role-based authorization

Clean and scalable backend architecture

Real-world HR workflows

Interactive, consistent UI

Production-ready Git hygiene

**📌 Executive Summary**

Dayflow demonstrates end-to-end SaaS engineering capability—from backend architecture and database modeling to frontend integration and secure authentication—aligned with real-world HRMS requirements and enterprise expectations.

**👤 Author**

Developed as part of the Odoo Hackathon to showcase full-stack SaaS development expertise.
