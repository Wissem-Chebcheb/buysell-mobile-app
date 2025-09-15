/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useRef, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import { Task } from '@Types/store.types'
import { useGetSellerTasksQuery } from '@services/redux/features/order/orderApi'
import { useAppSelector } from '@services/redux/hooks'
import BottomSheet from '@gorhom/bottom-sheet'

export const useTaskScreenPresenter = () => {
  const userState = useAppSelector((state) => state.user)
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<{
    orderBy: 'DESC' | 'ASC'
    status?: string
  }>({
    orderBy: 'DESC',
  })
  const [page, setPage] = useState<number>(1)
  const seller = userState.data?.seller
  const storeId = seller?.stores[0]?.id
  const filterBottomSheetRef = useRef<BottomSheet>(null)
  const sortBottomSheetRef = useRef<BottomSheet>(null)

  const { data, isLoading, isFetching, refetch } = useGetSellerTasksQuery(
    { sellerId: storeId, amount: 10, page: page, ...filter },
    { refetchOnMountOrArgChange: true }
  )
  useEffect(() => {
    if (data?.tasks && !isLoading && !isFetching) {
      setTasks((prev) => (page === 1 ? data.tasks : [...prev, ...data.tasks]))
    }
  }, [data, page])

  const tasksRefetch = () => {
    setPage(1)
    refetch()
  }
  const loadMore = () => {
    if (!isLoading && !isFetching && page < data?.totalPages) {
      setPage((prev) => prev + 1)
    }
  }

  const handleSort = (orderBy: 'DESC' | 'ASC') => {
    setPage(1)
    setFilter((prev) => ({ ...prev, orderBy }))
  }

  const handleFilter = (status: string[]) => {
    setPage(1)
    setFilter((prev) => ({
      ...prev,
      status: status.length > 0 ? status.join(',') : undefined,
    }))
  }

  useFocusEffect(
    useCallback(() => {
      refetch()
    }, [])
  )

  return {
    tasks,
    isLoading,
    isFetching,
    page,
    filterBottomSheetRef,
    sortBottomSheetRef,
    filter,
    handleSort,
    handleFilter,
    tasksRefetch,
    loadMore,
  }
}
