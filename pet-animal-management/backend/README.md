# Pet Animal Management Backend

This is the backend API for the Pet Animal Management System.

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)

### Installation

1. Install dependencies:
   ```
   npm install
   ```

2. Create a MySQL database named `minor_project`

3. Initialize the database with the schema:
   ```
   npm run init-db
   ```

4. Start the server:
   ```
   npm start
   ```
   
   For development with auto-restart:
   ```
   npm run dev
   ```

### Environment Variables

The following environment variables are required in the `.env` file:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_DATABASE=minor_project
DB_PORT=3306
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

## API Endpoints

### Authentication

- **Register User**: `POST /api/users/register`
  - Body: `{ "name": "John Doe", "email_id": "john@example.com", "password": "password123", "user_type": "user" }`

- **Login User**: `POST /api/users/login`
  - Body: `{ "email_id": "john@example.com", "password": "password123" }`

### User Profile

- **Get User Profile**: `GET /api/users/profile`
  - Headers: `Authorization: Bearer YOUR_TOKEN`

- **Update User Profile**: `PUT /api/users/profile`
  - Headers: `Authorization: Bearer YOUR_TOKEN`
  - Body: `{ "name": "Updated Name", "email_id": "updated@example.com" }`

## Database Schema

### Users Table

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email_id VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  user_type ENUM('ngo', 'user') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```