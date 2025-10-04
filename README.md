📦 Full-stack Delivery System
🚀 Overview
This is a full-stack delivery management system built with Spring Boot (backend) and React (frontend).
It allows users to:
Browse available products
Create new orders
Track order status
🛠️ Tech Stack
Backend: Spring Boot, Spring Data JPA, H2 Database, REST API
Frontend: React, TypeScript/JavaScript, Axios, React Router
Build Tools: Maven, npm
Deployment (optional): Render (backend), Vercel (frontend)
Products Page
Orders Page
⚙️ How to Run Locally
1️⃣ Backend (Spring Boot)
cd backend
./mvnw spring-boot:run
Backend runs at: http://localhost:8080
2️⃣ Frontend (React)
cd front-web
npm install
npm start
Frontend runs at: http://localhost:3000
📡 API Endpoints
GET /products → List all products
POST /orders → Create a new order
PUT /orders/{id}/delivered → Update order status to delivered
📖 Features
✔️ Product catalog with price & description
✔️ Place orders with delivery address & coordinates
✔️ View & manage order status
✔️ RESTful API with Spring Boot
👩‍💻 Author
Developed by Miranda Li (Wanyu Li) 🎓
Master’s in Computer Science, Northeastern University (Seattle)