/* eslint-disable @typescript-eslint/no-explicit-any */
import { useAlerts } from '@hooks/useAlerts'
import { useAppSelector } from '@services/redux/hooks'
import { Message, SocketRoom } from '@Types/chat.types'
import { logError } from '@utils/firebase'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { TextInput } from 'react-native'
import Config from 'react-native-config'
import { Socket, io } from 'socket.io-client'

export const useDiscussionScreenPresenter = ({
  currentRoom,
  seller,
}: {
  currentRoom: SocketRoom
  seller: boolean
}) => {
  const token = useAppSelector((state) => state.auth.tokens?.accessToken?.token)
  const uid = useAppSelector((state) => state.user?.data?.id)
  const [page, setPage] = useState<number>(1)
  const [hasNext, setHasNext] = useState<boolean>(true)
  const [loading, setLoading] = useState(true)
  const [messages, setMessages] = useState<Message[]>([])
  const socketRef = useRef<Socket | null>(null)
  const inputRef = useRef<TextInput>(null)
  const { handleSubmit, control, reset } = useForm({})

  const onSubmit = async (data: any) => {
    sendMessage(currentRoom, data.message)
  }
  const { alertRefetch } = useAlerts()

  const handleMessages = useCallback((newMessages: Message[]) => {
    if (newMessages.length === 0) {
      setLoading(false)
      setHasNext(false)
    }
    setMessages((prev) => {
      const unique = newMessages.filter(
        (msg) => !prev.some((prevMsg) => prevMsg.id === msg.id)
      )
      return [...unique, ...prev].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    })
    alertRefetch()
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.focus()
    }, 50) // Adjust delay as needed (e.g., 50ms)
    const socket = io(Config.BASE_URL + '/chat', {
      extraHeaders: {
        Authorization: token ?? '',
      },
    })
    socket?.emit('joinRoom', { roomId: currentRoom?.id, seller })
    socketRef.current = socket

    return () => {
      socket.disconnect()
      clearTimeout(timer)
    }
  }, [currentRoom?.id, token])

  useEffect(() => {
    socketRef?.current?.emit('get-messages', { roomId: currentRoom?.id, page })
    socketRef?.current?.on('messages', handleMessages)

    socketRef?.current?.on('error', (error: any) => {
      logError(error, 'DiscussionPresenter')
      setLoading(false)
    })

    return () => {
      socketRef?.current?.off('messages')
      socketRef?.current?.off('error')
    }
  }, [socketRef, page, currentRoom?.id])

  const sendMessage = (room: SocketRoom, input: string) => {
    input = input.trim()
    if (input) {
      socketRef.current?.emit('send-message', { roomId: room?.id, text: input })
      reset()
    }
  }

  const loadMore = () => {
    if (hasNext && socketRef) {
      setPage((prev) => prev + 1)
    }
  }

  return {
    sendMessage,
    messages,
    uid,
    control,
    loadMore,
    loading,
    onSubmit,
    handleSubmit,
    inputRef,
  }
}
