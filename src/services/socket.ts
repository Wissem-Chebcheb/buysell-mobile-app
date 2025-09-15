import Config from 'react-native-config'
import { io, Socket } from 'socket.io-client'
import { useAppSelector } from './redux/hooks'

let socket: Socket | null = null

const getSocket = () => {
  if (!socket) {
    const token = useAppSelector((state) => state.auth.tokens?.accessToken?.token)
    socket = io(Config.BASE_URL + '/chat', {
      extraHeaders: {
        Authorization: token ?? '',
      },
    })
  }
  return socket
}

const disconnectSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export { getSocket, disconnectSocket }
