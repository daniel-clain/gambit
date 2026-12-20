# Cloudflare Tunnel Setup Guide

This guide explains how to expose your Gambit game frontend and backend via Cloudflare Tunnel so multiple players can access it.

## Overview

- **Frontend**: Exposed via Cloudflare Tunnel (Parcel dev server)
- **Backend**: Exposed via separate Cloudflare Tunnel (Node.js server on port 9999)
- **Players**: Access frontend via Cloudflare Tunnel URL, which connects to backend via its own tunnel

## Prerequisites

1. Install Cloudflare Tunnel (cloudflared):
   ```bash
   # Windows (using Chocolatey)
   choco install cloudflared
   
   # Or download from: https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/installation/
   ```

## Setup Steps

### 1. Start Your Backend Server

```bash
npm run run-dev-backend
```

The backend should be running on `http://localhost:9999` (or `0.0.0.0:9999`).

### 2. Start Your Frontend Dev Server

```bash
npm run run-dev-frontend
```

The frontend should be running on `http://localhost:1234` (or similar Parcel port).

### 3. Create Backend Cloudflare Tunnel

In a new terminal, run:

```bash
cloudflared tunnel --url http://localhost:9999
```

This will output a URL like:
```
https://backend-xyz-1234.trycloudflare.com
```

**Copy this URL** - you'll need it for the next step.

### 4. Create Frontend Cloudflare Tunnel

In another new terminal, run:

```bash
cloudflared tunnel --url http://localhost:1234
```

(Replace `1234` with your actual Parcel dev server port)

This will output a URL like:
```
https://frontend-abc-5678.trycloudflare.com
```

### 5. Configure Frontend to Use Backend Tunnel URL

Set the environment variable when starting the frontend:

**Windows PowerShell:**
```powershell
$env:REACT_APP_BACKEND_URL="https://backend-xyz-1234.trycloudflare.com"; npm run run-dev-frontend
```

**Windows CMD:**
```cmd
set REACT_APP_BACKEND_URL=https://backend-xyz-1234.trycloudflare.com && npm run run-dev-frontend
```

**Linux/Mac:**
```bash
REACT_APP_BACKEND_URL=https://backend-xyz-1234.trycloudflare.com npm run run-dev-frontend
```

Or create a `.env` file in the project root:
```
REACT_APP_BACKEND_URL=https://backend-xyz-1234.trycloudflare.com
```

### 6. Share Frontend URL with Players

Players can now access the game at:
```
https://frontend-abc-5678.trycloudflare.com
```

The frontend will automatically connect to the backend via the tunnel URL you configured.

## Troubleshooting

### Connection Timeout

- Verify both tunnels are running
- Check that `REACT_APP_BACKEND_URL` is set correctly
- Ensure backend tunnel URL matches what you set in the environment variable
- Check browser console for connection errors

### Backend Not Accessible

- Verify backend is running: `http://localhost:9999/health` should return JSON
- Check backend console for connection logs
- Ensure backend tunnel is pointing to `localhost:9999`

### Frontend Not Loading

- Verify frontend dev server is running
- Check Parcel output for the correct port number
- Ensure frontend tunnel is pointing to the correct Parcel port

## Notes

- Cloudflare Tunnel URLs are temporary and change each time you restart the tunnel
- For permanent URLs, set up a named tunnel in Cloudflare Zero Trust
- Both tunnels must be running for the game to work
- The backend tunnel URL must be accessible via HTTPS (Cloudflare provides this automatically)

