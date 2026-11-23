# Nesiha Da'wah Bot

Nesiha is a full-stack Telegram Dawah and advice platform built with React, Vite, Express, and SQLite. It provides a web interface and bot backend for sharing educational programs, receiving advice requests, managing messages, and communicating with subscribers.

## Features

- Telegram bot integration
- Express API backend
- React-based web interface
- SQLite persistence
- Scheduled Dawah and notification tasks
- Advice/request workflow
- Development support for simultaneous client and server processes

## Tech stack

- React 18
- Vite
- Tailwind CSS
- Express
- SQLite via `better-sqlite3`
- Telegram Bot API
- `node-cron`

## Requirements

- Node.js 18 or newer
- npm
- A Telegram bot token

## Run locally

```bash
npm install
npm run dev
```

The development command starts the Express server and Vite client concurrently.

## Available scripts

```bash
npm run dev
npm run dev:server
npm run dev:client
npm run build
npm start
```

## Project structure

```text
src/       React frontend
server/    Express API and Telegram bot logic
public/    Static assets
index.html Application entry HTML
```

## Data files

SQLite database state files include `nesiha.db-shm` and `nesiha.db-wal`. Database files and temporary database state should not be committed to source control in shared repositories. Use migrations or a stable database location for production data.

## Configuration

Configure the Telegram bot token and server settings through environment variables or application configuration before production use. Do not commit tokens or private credentials.

## Security considerations

- Use environment variables for secrets
- Apply authentication and authorization to administrative routes
- Do not commit database state or personal advice submissions
- Restrict CORS and expose only required API endpoints
- Use HTTPS and keep dependencies updated
