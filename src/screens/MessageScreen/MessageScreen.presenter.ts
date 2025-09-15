/* eslint-disable @typescript-eslint/no-explicit-any */
import { useFocusEffect } from '@react-navigation/native'
import { useAppSelector } from '@services/redux/hooks'
import { useCallback, useEffect, useRef, useState } from 'react'
import Config from 'react-native-config'
import { io, Socket } from 'socket.io-client'
import { isEqual } from '@utils/general'
import { RoomsRes, SocketRoom } from '@Types/chat.types'
import { logError } from '@utils/firebase'

export const useMessageScreenPresenter = () => {
  const token = useAppSelector((state) => state.auth.tokens?.accessToken?.token)
  const [page, setPage] = useState<number>(1)
  const [hasNext, setHasNext] = useState<boolean>(false)
  const [loading, setLoading] = useState(true)
  const [rooms, setRooms] = useState<SocketRoom[]>([])
  const socketRef = useRef<Socket | null>(null)

  useEffect(() => {
    const socket = io(Config.BASE_URL + '/chat', {
      extraHeaders: {
        Authorization: token ?? '',
      },
    })
    socketRef.current = socket

    return () => {
      socket.disconnect()
    }
  }, [token])

  const fetchRooms = useCallback(() => {
    if (socketRef?.current) {
      socketRef.current?.emit('user-rooms', {
        seller: false,
        page,
        amount: 25,
      })
    }
  }, [page])
  useEffect(() => {
    if (!socketRef.current) return

    const handleRooms = (responseRooms: RoomsRes) => {
      setHasNext(responseRooms.totalPages > page)

      if (!isEqual(rooms, responseRooms?.rooms)) {
        setRooms((prev) =>
          page === 1 ? responseRooms?.rooms : [...prev, ...(responseRooms?.rooms ?? [])]
        )
      }
      setLoading(false)
    }

    const handleError = (error: any) => {
      logError(error, 'MessagePresenterClient')
      setLoading(false)
    }

    socketRef.current.on('rooms', handleRooms)
    socketRef.current.on('error', handleError)

    return () => {
      if (socketRef.current) {
        socketRef.current.off('rooms')
        socketRef.current.off('error')
        // socketRef.current.disconnect()
      }
    }
  }, [])

  const createRoom = (sellerId: string) => {
    socketRef?.current?.emit('createRoom', { sellerId })
  }

  useEffect(() => {
    if (socketRef.current) {
      fetchRooms()
    }
  }, [page])

  useFocusEffect(
    useCallback(() => {
      if (socketRef.current) {
        setPage(1)
        setLoading(true)
        fetchRooms()
      }
    }, [])
  )
  const loadMore = () => {
    if (!loading && socketRef?.current && hasNext) {
      setPage((prev) => prev + 1)
    }
  }

  const refetch = () => {
    setLoading(true)
    if (page === 1) fetchRooms()
    else setPage(1)
  }

  return { rooms, createRoom, refetch, loadMore, loading, token }
}
