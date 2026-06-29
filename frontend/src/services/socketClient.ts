import { io } from 'socket.io-client'

function getSocketUrl() {
  const explicitUrl = import.meta.env.VITE_SOCKET_URL
  if (explicitUrl) {
    return explicitUrl
  }

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8091/api'
  return apiBaseUrl.replace(/\/api\/?$/, '')
}

export const socketClient = io(getSocketUrl(), {
  autoConnect: false,
  transports: ['websocket', 'polling'],
})

export function connectSocket() {
  if (!socketClient.connected) {
    socketClient.connect()
  }
}

export function disconnectSocket() {
  if (socketClient.connected) {
    socketClient.disconnect()
  }
}
