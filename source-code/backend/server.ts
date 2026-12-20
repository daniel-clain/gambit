import express from "express"
import http from "http"
import { Server } from "socket.io"
import { serveFavicon, setupRestartServerEndpoint } from "./express-middleware"
import { GameHost } from "./game-host/game-host"

const serverPort = 9999
const serverHost = "0.0.0.0" // Bind to all network interfaces to allow external connections
const environment = process.env.NODE_ENV
console.log("Environment:", environment)

// Create an Express app and HTTPS server
const expressApp = express()

let server

// Serve frontend files based on environment
if (environment === "production") {
  setupRestartServerEndpoint(expressApp)

  serveFavicon(expressApp)

  console.log("Serving static files from production build...")

  expressApp.use(express.static("production-builds/main-game"))

  /* const httpsServer = createHttpsServer(expressApp)
  server = httpsServer
  httpsServer.listen(serverPort, () =>
    console.log(`HTTPS server listening on port ${serverPort}`)
  ) */

  server = http.createServer(expressApp)
  server.listen(serverPort, serverHost, () => {
    console.log(
      `[Backend] HTTP server listening on ${serverHost}:${serverPort}`
    )
    console.log(`[Backend] Server accessible at http://localhost:${serverPort}`)
    console.log(
      `[Backend] Server accessible on network at http://<your-ip>:${serverPort}`
    )
  })
} else {
  // In development, we still need Express for health check endpoint
  server = http.createServer(expressApp)
  server.listen(serverPort, serverHost, () => {
    console.log(
      `[Backend] HTTP server listening on ${serverHost}:${serverPort}`
    )
    console.log(`[Backend] Server accessible at http://localhost:${serverPort}`)
    console.log(
      `[Backend] Server accessible on network at http://<your-ip>:${serverPort}`
    )
    console.log(
      "[Backend] Development mode: Use Parcel dev server for frontend."
    )
  })
}

// Add a simple health check endpoint to verify server is reachable
expressApp.get("/health", (req, res) => {
  console.log(
    "[Backend] Health check requested from:",
    req.ip || req.connection.remoteAddress
  )
  res.json({
    status: "ok",
    port: serverPort,
    timestamp: new Date().toISOString(),
  })
})

// Initialize WebSocket server with CORS configuration
// socket.io default port is 3000
const webSocketServer = new Server(server, {
  cors: {
    origin: "*", // Allow connections from any origin in development
    methods: ["GET", "POST"],
    credentials: true,
  },
  transports: ["websocket", "polling"], // Support both transports
  allowEIO3: true, // Allow Engine.IO v3 clients for compatibility
})

// Log all connection attempts (even failed ones)
webSocketServer.engine.on("connection_error", (err: any) => {
  console.error("[Backend] Socket.IO connection error:", {
    message: err.message,
    description: err.description,
    context: err.context,
    type: err.type,
  })
})

webSocketServer.engine.on("initial_headers", (headers: any, req: any) => {
  console.log("[Backend] Socket.IO handshake attempt from:", {
    ip: req.socket.remoteAddress,
    userAgent: req.headers["user-agent"],
    origin: req.headers.origin,
  })
})

console.log("[Backend] WebSocket server initialized and ready for connections")
console.log("[Backend] Health check available at: http://localhost:9999/health")

new GameHost(webSocketServer)
