# Dental Project - Database Setup Guide

## System Requirements
- **Node.js** (v14 or higher)
- **MySQL Server** (v5.7 or higher)
- **npm** (comes with Node.js)

---

## Step 1: Install MySQL Server

### Windows:
1. Download MySQL from: https://dev.mysql.com/downloads/mysql/
2. Run the installer and follow the setup wizard
3. Choose MySQL Server and MySQL Workbench for easy management
4. Remember the root password you set during installation

### Mac:
```bash
brew install mysql
brew services start mysql
```

### Linux (Ubuntu):
```bash
sudo apt-get update
sudo apt-get install mysql-server
sudo mysql_secure_installation
```

---

## Step 2: Create Database

1. Open **MySQL Workbench** or use command line
2. Connect to MySQL using root account
3. Create the database:
```sql
CREATE DATABASE dental_db;
```

---

## Step 3: Configure Backend

### 3.1 Navigate to backend folder:
```bash
cd backend
```

### 3.2 Install dependencies:
```bash
npm install
```

### 3.3 Create `.env` file from `.env.example`:
```bash
# Copy the .env.example file
cp .env.example .env
```

### 3.4 Edit `.env` file with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=dental_db
DB_PORT=3306
PORT=3000
NODE_ENV=development
```

**Note:** Replace `your_mysql_password` with the password you set during MySQL installation.

---

## Step 4: Start the Backend Server

### From the backend folder:
```bash
npm start
```

You should see:
```
Server running on http://localhost:3000
Users table created or already exists
```

### For Development (with auto-reload):
```bash
npm run dev
```

---

## Step 5: Configure Frontend

The Angular app is already configured to connect to the backend. The UserService is set to use `http://localhost:3000/api/auth`

---

## Step 6: Run Both Servers

### Terminal 1 (Backend):
```bash
cd backend
npm start
```

### Terminal 2 (Frontend):
```bash
npm start
```

The Angular app will run at: `http://localhost:4200`

---

## Database Schema

The backend automatically creates the following table:

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

## API Endpoints

### 1. User Registration
- **URL:** `POST http://localhost:3000/api/auth/register`
- **Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123",
  "phone": "1234567890"
}
```

### 2. User Login
- **URL:** `POST http://localhost:3000/api/auth/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### 3. Get All Users (Admin)
- **URL:** `GET http://localhost:3000/api/auth/users`

---

## Troubleshooting

### MySQL Connection Error
- Check if MySQL is running: `mysql -u root -p`
- Verify credentials in `.env` file
- Make sure `dental_db` database exists

### Backend won't start
- Clear `node_modules`: `rm -rf node_modules` then `npm install`
- Check port 3000 is not in use: `netstat -ano | findstr :3000` (Windows)

### CORS errors in Angular
- Backend already has CORS enabled
- Make sure backend is running before starting frontend

### Password not matching error
- Ensure confirmPassword matches password exactly
- Passwords must be at least 6 characters

---

## Next Steps

1. Create Login Component
2. Add JWT authentication for secure sessions
3. Create Protected Routes
4. Add Appointment booking database table
5. Add Doctor management database table
6. Add Patient records database table

---

## Testing the Setup

1. Start Backend: `cd backend && npm start`
2. Start Frontend: `npm start`
3. Open `http://localhost:4200` in browser
4. Click Sign Up
5. Fill in the form and submit
6. Check MySQL Workbench to see if user was saved

**Congratulations! Your database is now connected! 🎉**
