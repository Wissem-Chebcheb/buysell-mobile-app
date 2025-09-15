/* eslint-disable @typescript-eslint/no-explicit-any */
import { RoomsRes, SocketRoom } from '@Types/chat.types'
import { TabItem } from '@Types/global.types'
import { useFocusEffect } from '@react-navigation/native'
import { useAppSelector } from '@services/redux/hooks'
import { io, Socket } from 'socket.io-client'
import { logError } from '@utils/firebase'
import { isEqual } from '@utils/general'
import { useCallback, useEffect, useRef, useState } from 'react'
import Config from 'react-native-config'

export const useMessageScreenPresenter = () => {
  const token = useAppSelector((state) => state.auth.tokens?.accessToken?.token)
  const [page, setPage] = useState<number>(1)
  const [hasNext, setHasNext] = useState<boolean>(false)
  const [loading, setLoading] = useState(true)
  const data = useAppSelector((state) => state.user.data)
  const seller = data?.seller
  const storeId = seller?.stores[0]?.id
  const [rooms, setRooms] = useState<SocketRoom[]>([])
  const socketRef = useRef<Socket | null>(null)
  const [activeTab, setActiveTab] = useState<number>(1)
  const items: TabItem[] = [
    { id: 1, label: 'Commandes' },
    { id: 2, label: 'Devis', disabled: true },
  ]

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
    if (storeId && socketRef?.current) {
      socketRef.current?.emit('seller-rooms', {
        sellerId: storeId,
        page,
        amount: 25,
      })
    }
  }, [page, storeId])

  useEffect(() => {
    if (!socketRef.current) return

    const handleRooms = (responseRooms: RoomsRes) => {
      setHasNext(responseRooms.totalPages > page)

      if (!isEqual(rooms, responseRooms?.rooms)) {
        setRooms((prev) =>
          page === 1 ? responseRooms?.rooms : [...prev, ...responseRooms?.rooms]
        )
      }
      setLoading(false)
    }

    const handleError = (error: any) => {
      logError(error, 'MessagePresenterSeller')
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

  return { rooms, activeTab, loadMore, refetch, setActiveTab, items, loading }
}
