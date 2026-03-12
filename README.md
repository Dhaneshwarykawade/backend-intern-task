# Backend Developer Intern Task

## Tech Stack

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JWT Authentication

## Project Setup

1. Clone the repository

git clone <repo-link>

2. Install dependencies

npm install

3. Configure environment variables

Create `.env` file using `.env.example`

4. Start server

npm run dev

Server runs at:

http://localhost:5000

## Database Setup

Import `database.sql` in MySQL:

CREATE DATABASE intern_backend;

Then run the SQL script.

## API Endpoints

Authentication

POST /auth/register  
POST /auth/login

Projects

POST /projects  
GET /projects  
GET /projects/:id  
PUT /projects/:id  
DELETE /projects/:id  

Daily Progress Reports

POST /projects/:id/dpr  
GET /projects/:id/dpr  

## Postman Collection

Import the file:

postman/backend_api.postman_collection.json