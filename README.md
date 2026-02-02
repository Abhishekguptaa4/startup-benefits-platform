# Startup Benefits Platform

## Features
- JWT Authentication
- Role Based Authorization
- Claim System
- Locked Deals for Verified Users
- Admin Approval Workflow
- Protected Routes (Frontend + Backend)

## Tech Stack
- Node.js
- Express
- MongoDB
- Next.js 16
- Tailwind CSS

## Setup

### Backend
cd server
npm install
npm run dev

### Frontend
cd client
npm install
npm run dev

## API Endpoints

POST /api/auth/register  
POST /api/auth/login  
GET /api/auth/me  
POST /api/claims/:dealId  
GET /api/claims/my  
PUT /api/claims/:claimId/status  
