import { runInAction } from "mobx"
import io from "socket.io-client"
import { ClientNameAndID } from "../../backend/game-host/game-host.types"
import { AbilityData } from "../../game-components/abilities-general/ability"
import {
  ServerGameUIState,
  ServerPreGameUIState,
} from "../../interfaces/front-end-state-interface"
import { Bet } from "../../interfaces/game/bet"
import { DropPlayerObj } from "../../types/game/front-end-service-types"
import { frontEndState } from "../front-end-state/front-end-state"
import { connectToGameHost } from "./front-end-service"

let socket: SocketIOClient.Socket

const clientToHostFunctions = {
  connectToHost: ({ name, id }: ClientNameAndID) => {
    console.log("connect fired")
    socket.emit("connectToHost", { name, id })
  },
  create: () => socket.emit("create"),
  testConnection: () => socket.emit("testConnection"),
  cancel: (gameId: string) => socket.emit("cancel", gameId),
  start: (gameId: string) => socket.emit("start", gameId),
  join: (gameId: string) => socket.emit("join", gameId),
  readyToStart: ({ gameId, ready }: { gameId: string; ready: boolean }) =>
    socket.emit("readyToStart", { gameId, ready }),
  leave: (gameId: string) => socket.emit("leave", gameId),
  reJoin: (gameId: string) => socket.emit("reJoin", gameId),
  submitGlobalChat: (message: string) =>
    socket.emit("submitGlobalChat", message),
  reset: ({ name, id }: Partial<ClientNameAndID>) => {
    socket.emit("reset", { name, id })
  },
}

const clientToGameFunctions = {
  toggleReady: () => socket.emit("toggleReady"),
  betOnFighter: (bet: Bet) => socket.emit("betOnFighter", bet),
  borrowMoney: (amount: number) => socket.emit("borrowMoney", amount),
  payBackMoney: (amount: number) => socket.emit("payBackMoney", amount),
  abilityConfirmed: (ability: AbilityData) =>
    socket.emit("abilityConfirmed", ability),
  toggleDropPlayer: (obj: DropPlayerObj) => {
    socket.emit("toggleDropPlayer", obj)
  },
}

/**
 * Determines the backend WebSocket URL based on how the frontend is accessed
 *
 * IMPORTANT FOR CLOUDFLARE TUNNEL SETUP:
 * - Frontend and backend need SEPARATE Cloudflare Tunnels
 * - Frontend tunnel: exposes your Parcel dev server (port 1234 or similar)
 * - Backend tunnel: exposes your backend server (port 9999)
 * - Set REACT_APP_BACKEND_URL to your backend tunnel URL (e.g., https://backend-xyz.trycloudflare.com)
 *
 * @returns The WebSocket URL for the backend server
 */
function getBackendSocketUrl(): string {
  // Allow explicit override via environment variable (RECOMMENDED for Cloudflare Tunnel)
  // Set this to your backend Cloudflare Tunnel URL
  // Example: REACT_APP_BACKEND_URL=https://backend-xyz.trycloudflare.com
  if (process.env.REACT_APP_BACKEND_URL) {
    const url = process.env.REACT_APP_BACKEND_URL
    console.log(
      "[WebSocket] Using backend URL from REACT_APP_BACKEND_URL:",
      url
    )
    return url
  }

  const env = process.env.NODE_ENV
  const hostname = window.location.hostname
  const protocol = window.location.protocol === "https:" ? "https:" : "http:"

  // If accessed via Cloudflare Tunnel or external domain
  // Note: This assumes backend is on same domain with different port
  // For separate Cloudflare Tunnel, use REACT_APP_BACKEND_URL instead
  if (
    hostname !== "localhost" &&
    hostname !== "127.0.0.1" &&
    !hostname.startsWith("192.168.") &&
    !hostname.startsWith("10.")
  ) {
    // Try same hostname with port 9999 (works if backend tunnel uses same domain)
    // For separate tunnel, you MUST set REACT_APP_BACKEND_URL
    const backendUrl = `${protocol}//${hostname}:9999`
    console.warn(
      "[WebSocket] Detected external access but no REACT_APP_BACKEND_URL set."
    )
    console.warn("[WebSocket] Attempting to use:", backendUrl)
    console.warn(
      "[WebSocket] If this fails, set REACT_APP_BACKEND_URL to your backend Cloudflare Tunnel URL"
    )
    return backendUrl
  }

  // Local development - use localhost when frontend and backend are on same machine
  if (env === "development") {
    return "http://localhost:9999"
  }

  // Production fallback - use same origin
  return `${protocol}//${hostname}:9999`
}

export const websocketService = {
  init() {
    const env = process.env.NODE_ENV
    console.log(`websocket service node env: ${process.env.NODE_ENV}`)
    console.log(
      `[WebSocket] Frontend accessed from: ${window.location.hostname}`
    )

    const socketUrl = getBackendSocketUrl()
    console.log("[WebSocket] Initializing socket connection to:", socketUrl)

    socket = io(socketUrl, {
      transports: ["websocket", "polling"], // Support both for tunnel compatibility
      reconnection: true,
      rejectUnauthorized: false,
      // For Cloudflare Tunnel, we might need to use polling first
      upgrade: true,
      rememberUpgrade: true,
    })

    console.log("[WebSocket] Socket instance created:", {
      id: socket.id,
      connected: socket.connected,
      disconnected: socket.disconnected,
      url: socketUrl,
    })

    socket.on("error", (x: any) => {
      console.error("[WebSocket] Socket error:", x)
    })

    socket.on("connect_error", (error: any) => {
      console.error("[WebSocket] Connection error:", {
        message: error.message,
        description: error.description,
        context: error.context,
        type: error.type,
        transport: error.transport,
        attemptedUrl: socketUrl,
      })
    })

    socket.on("reconnect", (attemptNumber: number) => {
      console.log(
        "[WebSocket] Reconnected successfully after",
        attemptNumber,
        "attempt(s)"
      )
    })

    socket.on("reconnect_attempt", (attemptNumber: number) => {
      console.log("[WebSocket] Reconnection attempt #", attemptNumber)
    })

    socket.on("reconnect_error", (error: any) => {
      console.error("[WebSocket] Reconnection error:", error)
    })

    socket.on("reconnect_failed", () => {
      console.error("[WebSocket] Reconnection failed - all attempts exhausted")
    })

    try {
      console.log("[WebSocket] Attempting to connect...", {
        socketExists: !!socket,
        alreadyConnected: socket?.connected,
        socketId: socket?.id,
      })

      socket.connect()

      console.log("[WebSocket] connect() called, waiting for connection...")

      socket.on("connect", (x: any) => {
        console.log("[WebSocket] ✅ Connection successful!", {
          socketId: socket.id,
          eventData: x,
        })

        runInAction(() => {
          frontEndState.clientUIState.isConnectedToWebsocketServer = true
        })
        const { clientName } = frontEndState.clientUIState.clientPreGameUIState
        if (clientName) {
          console.log(
            "[WebSocket] Client name found, connecting to game host..."
          )
          connectToGameHost()
        } else {
          console.log(
            "[WebSocket] No client name set, skipping game host connection"
          )
        }
      })

      socket.on("disconnect", (reason: string) => {
        console.warn("[WebSocket] ❌ Disconnected:", {
          reason,
          socketId: socket.id,
          wasConnected: socket.connected,
        })
        runInAction(() => {
          frontEndState.clientUIState.isConnectedToWebsocketServer = false
        })
      })

      // Log connection state periodically for debugging
      setTimeout(() => {
        console.log("[WebSocket] Connection status check:", {
          connected: socket.connected,
          disconnected: socket.disconnected,
          id: socket.id,
        })
      }, 2000)
    } catch (e) {
      console.error("[WebSocket] ❌ Exception during connection setup:", e)
    }

    socket.on(
      "To Client From Server - Lobby Ui",
      (serverPreGameUIState: ServerPreGameUIState) => {
        console.log("serverPreGameUIState", serverPreGameUIState)
        runInAction(() => {
          frontEndState.serverUIState.serverPreGameUIState =
            serverPreGameUIState
          if (!frontEndState.clientUIState.isConnectedToGameHost) {
            frontEndState.clientUIState.isConnectedToGameHost = true
          }
        })
      }
    )
    socket.on(
      "To Client From Server - Game Ui",
      (serverGameUIState: ServerGameUIState) => {
        runInAction(() => {
          //console.log("serverGameUIState", serverGameUIState)
          frontEndState.serverUIState.serverGameUIState = serverGameUIState
          frontEndState.clientUIState.clientPreGameUIState.hasGameData = true
        })
      }
    )
  },
  sendUpdate: { ...clientToHostFunctions, ...clientToGameFunctions },
  disconnect() {
    socket.disconnect()
    this.init()
  },
}
