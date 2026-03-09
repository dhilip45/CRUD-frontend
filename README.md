User Management System
📌 Project Overview

The User Management System is a full-stack web application that allows users to register, log in, and manage user data efficiently. The system supports authentication, role-based access, and CRUD operations.

The frontend is built using React.js, while the backend is developed with Spring Boot (JDBC) and connected to a MySQL database.

🚀 Features

User Registration

Secure Login Authentication

Add, View, Update, and Delete Users

Form Validation

Responsive User Interface

REST API Integration

🛠 Tech Stack

Frontend
React.js
HTML5
CSS3
JavaScript
Bootstrap

Backend
Spring Boot
JDBC

Database
MySQL

🖥️ Screenshots
🔹 Login Page
🔹 Registration Page
🔹 User Dashboard
🔹 Add User Form

⚙️ Installation
Clone Repository
git clone https://github.com/dhilip45/user-management-system.git

Backend Setup
Configure database in application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/user_management
spring.datasource.username=root
spring.datasource.password=yourpassword
Run Spring Boot application.

Frontend Setup
npm install
npm start

Open browser:
http://localhost:3000

🔗 API Endpoints
| Method | Endpoint    | Description       |
| ------ | ----------- | ----------------- |
| POST   | /register   | Register new user |
| POST   | /login      | User login        |
| GET    | /users      | Get all users     |
| PUT    | /users/{id} | Update user       |
| DELETE | /users/{id} | Delete user       |

📈 Future Improvements
JWT Authentication
Password Encryption (BCrypt)
Pagination & Search
Cloud Deployment
