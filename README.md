# Music Library Micro Frontend

A modern, responsive music library application built with React and micro frontend architecture using Module Federation. This application demonstrates role-based authentication and micro frontend architecture in action.

## Table of Contents
- [How to Run Locally](#how-to-run-locally)
- [Deployment](#deployment)
- [Demo Credentials](#demo-credentials)
- [Architecture Overview](#architecture-overview)
  - [Micro Frontend Architecture](#micro-frontend-architecture)
  - [Role-Based Authentication](#role-based-authentication)

## How to Run Locally

### Prerequisites
- Node.js (v16 or later)
- npm (v7 or later) or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd jingle-jigsaw-main/music-library-micro-frontend
   ```

2. **Install Dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install dependencies for both main app and micro frontend
   npm run install:all
   ```

3. **Start Development Servers**
   - **Option 1**: Single command (recommended)
     ```bash
     npm start
     ```
   - **Option 2**: Separate terminals
     ```bash
     # Terminal 1 - Start Micro Frontend
     cd music-library-mf
     npm run dev
     
     # Terminal 2 - Start Main Application
     cd ../main-app
     npm run dev
     ```

4. **Access the Application**
   - Main Application: [http://localhost:5173](http://localhost:5173)
   - Micro Frontend (dev): [http://localhost:4173](http://localhost:4173)

## Deployment

### Prerequisites
- Vercel account (for frontend deployment)
- Basic understanding of CI/CD pipelines

### Deployment Steps

1. **Build for Production**
   ```bash
   # From the root directory
   npm run build
   ```

2. **Deploy to Vercel**
   - Push your code to a GitHub/GitLab repository
   - Connect your Vercel account to the repository
   - Configure build settings:
     - Framework: Vite
     - Root Directory: `main-app` (for the main application)
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - Deploy!

3. **Environment Variables**
   Ensure these environment variables are set in your Vercel project:
   ```
   VITE_MICRO_FRONTEND_URL=https://your-micro-frontend-url.vercel.app
   NODE_ENV=production
   ```

## Demo Credentials

### Admin Access
- **URL**: [https://finacplus-8sm8.vercel.app/](https://finacplus-8sm8.vercel.app/)
- **Username**: `admin`
- **Password**: `admin123`

### Regular User Access
- **URL**: Your deployed URL or `http://localhost:5173`
- **Username**: `user`
- **Password**: `user123`

## Architecture Overview

### Micro Frontend Architecture

This application follows the micro frontend architecture pattern using Module Federation, which allows for:

- **Independent Deployment**: Deploy micro frontends separately
- **Technology Agnostic**: Different parts can use different frameworks
- **Team Autonomy**: Teams can work on different features independently
- **Incremental Updates**: Update parts of the application without redeploying everything

**Key Components**:
1. **Main App (Host)**
   - Handles authentication
   - Manages routing
   - Orchestrates micro frontends
   - Provides shared dependencies

2. **Music Library MF (Remote)**
   - Self-contained music management system
   - Exposes components to the host app
   - Can be developed and deployed independently

### Role-Based Authentication

The authentication system is built with the following features:

1. **User Roles**
   - **Admin**: Full access to all features, including user management
   - **Regular User**: View-only access to music library

2. **Authentication Flow**
   - JWT-based authentication
   - Protected routes based on user roles
   - Session persistence using localStorage

3. **Security Features**
   - Password hashing
   - Protected API endpoints
   - Role-based component rendering
   - Secure token management

4. **State Management**
   - React Context API for global state
   - Persistent user sessions
   - Role-based UI rendering

## Available Scripts

From the root directory:

- `npm start` - Start both applications in development mode
- `npm run build` - Build both applications for production
- `npm run preview` - Preview the production build locally
- `npm run clean` - Clean build artifacts from both applications
- `npm run install:all` - Install dependencies for all projects

## Troubleshooting

1. **Blank Page on Load**
   - Ensure the micro frontend is running at `http://localhost:4173`
   - Check browser console for any errors
   - Verify all environment variables are set correctly

2. **Authentication Issues**
   - Clear browser localStorage and refresh
   - Verify credentials match exactly (case-sensitive)
   - Check network tab for failed API requests

3. **Build Failures**
   - Ensure all dependencies are installed
   - Check Node.js version compatibility
   - Delete `node_modules` and reinstall dependencies
   - Ensure both applications are running on their respective ports
   - Clear browser cache if you encounter stale content

3. **Production Deployment**:
   - Build the micro frontend first
   - Update the main app's Vite config with the production URL of the micro frontend
   - Build the main app
   - Deploy both applications to your hosting provider

## License

MIT
