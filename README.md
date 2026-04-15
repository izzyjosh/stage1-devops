# Stage 1 DevOps API

A simple TypeScript + Express API with three public GET endpoints for status and profile data.

## Run Locally

### Prerequisites

- Node.js 18+
- npm

### Clone Project

```bash
git clone https://github.com/izzyjosh/stage1-devops.git
cd stage1-devops
```

### Setup

```bash
npm install
```

### Start in development mode

```bash
npm run dev
```

The API starts on:

- `http://localhost:3000` by default
- or `http://localhost:<PORT>` if you set a `PORT` environment variable

## API Endpoints

### 1) `GET /`

Returns a basic API status message.

Expected response (`200 OK`):

```json
{
  "message": "API is running"
}
```

### 2) `GET /health`

Returns a health check message.

Expected response (`200 OK`):

```json
{
  "message": "healthy"
}
```

### 3) `GET /me`

Returns profile information.

Expected response (`200 OK`):

```json
{
  "name": "Joshua Joseph",
  "email": "joshuajosephizzyjosh@gmail.com",
  "github": "https://github.com/izzyjosh"
}
```

## Live Deployment URL

Replace this with your deployed API URL:

`https://stage-one-devops.duckdns.org`
