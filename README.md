# Journal Application

A personal journal application with a skeuomorphic paper journal design.

## Features

- User authentication (login/register)
- Create, read, update, and delete journal entries
- Weather lookup (requires OpenWeatherMap API key)
- User profile management
- Skeuomorphic "paper journal" UI design

## Tech Stack

**Backend:**
- Java 17+
- Spring Boot 4.0.2
- MongoDB
- Spring Security (HTTP Basic auth)

**Frontend:**
- React 18
- Vite
- Plain CSS (skeuomorphic design)

## Setup

### Backend

1. Install Java 17+ and MongoDB
2. Add your OpenWeatherMap API key to `src/main/resources/application-dev.yml`:
   ```yaml
   Weather:
     api:
       key: YOUR_API_KEY_HERE
   ```
3. Run:
   ```bash
   ./mvnw spring-boot:run
   ```
   Backend runs on `http://localhost:8081/journalApp`

### Frontend

1. Install Node.js
2. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```
   Frontend runs on `http://localhost:5173`

## Usage

1. Open `http://localhost:5173`
2. Register a new account
3. Start writing journal entries
