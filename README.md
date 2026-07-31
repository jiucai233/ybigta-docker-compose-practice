# Docker Compose Practice Hub

## Project Overview
A comprehensive learning environment for implementing a Docker-based application with React, Node.js, PostgreSQL, and Redis.

## Structure
```
backend/    Node.js API + Dockerfile + init.sql
frontend/   React (Vite) + Dockerfile (nginx)
docker-compose.yaml
```
Both `backend/` and `frontend/` are self-contained: `cd` into either one and `docker build -t <name> .` works.

## Prerequisites

Before you begin, ensure you have the following installed:
*   **Node.js** (LTS recommended)
*   **npm** (comes with Node.js)
*   **Docker Desktop** (or Docker Engine and Docker Compose)

## Running the Application

There are two primary ways to run this application:

### 1. For Frontend Development (using `npm run dev`)

This method is recommended when you are actively developing the frontend, as it provides a fast development server with features like Hot Module Replacement (HMR).

1.  **Stop any running Docker containers** that might be using port 3000:
    ```bash
    docker compose down
    ```
2.  **Navigate to the `frontend/` directory** (where `package.json` is located).
3.  **Install frontend dependencies**:
    ```bash
    npm install
    ```
4.  **Start the frontend development server**:
    ```bash
    npm run dev
    ```
    The frontend application will be available at `http://localhost:3000/`.

### 2. Full-stack with Docker Compose (Production-like environment)

This method builds and runs both the frontend and backend services, along with PostgreSQL and Redis, in a containerized environment. This is suitable for testing the full application stack or for deployment.

1.  **Build and run the Docker containers**:
    ```bash
    docker compose up --build
    ```
    This command will:
    *   Build the backend service.
    *   Build the frontend service (using Nginx to serve the production build).
    *   Start PostgreSQL, Redis, backend, and frontend containers.

2.  **Access the application**:
    The frontend application will be available at `http://localhost:3000/`.

    *Note: The backend API will be accessible internally within the Docker network. If you need to access it directly, check your `docker-compose.yaml` for port mappings (e.g., `http://localhost:5000/`).*