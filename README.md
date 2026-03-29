Blog Application

A full-stack backend project built using Java Spring Boot that enables users to create, manage, and interact with blog posts. The application follows a layered architecture and implements secure authentication with RESTful APIs.

🚀 Features
🔐 User Authentication & Authorization (JWT-based)
📝 Create, Update, and Delete Blog Posts
📂 Categorize Posts
💬 Add Comments on Posts
🔍 Pagination & Sorting for Posts
📡 RESTful API Design
🛡️ Exception Handling & Validation
🗄️ Database Integration with MySQL
🛠️ Tech Stack
Backend: Java, Spring Boot
Frameworks: Spring Web, Spring Data JPA, Spring Security
Database: MySQL
Build Tool: Maven
Authentication: JWT (JSON Web Token)
API Testing: Postman
🏗️ Architecture

The project follows a layered architecture:

Controller Layer → Handles HTTP requests
Service Layer → Business logic
Repository Layer → Database interaction
Entity Layer → Database models
📁 Project Structure
blog-application/
│── src/main/java/com/blog
│   ├── controller
│   ├── service
│   ├── repository
│   ├── entity
│   ├── dto
│   ├── security
│   └── exception
│
│── src/main/resources
│   ├── application.properties
│
│── pom.xml
