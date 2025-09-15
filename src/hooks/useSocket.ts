import { useEffect, useState } from 'react'
import { getSocket, disconnectSocket } from '@services/socket'

const useSocket = () => {
  const socket = getSocket()
  const [connected, setConnected] = useState<boolean>(socket?.connected)

  useEffect(() => {
    if (socket) {
      setConnected(socket.connected)
    } else setConnected(false)
    
    return () => {
      disconnectSocket()
    }
  }, [socket])

  return { socket, connected }
}

export default useSocket
