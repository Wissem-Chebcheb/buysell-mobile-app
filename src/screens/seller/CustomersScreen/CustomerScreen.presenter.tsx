import BottomSheet from '@gorhom/bottom-sheet'
import { useGetAllWilayasQuery } from '@services/redux/features/cities/citiesApi'
import { useGetSellerCompletedCustomersQuery } from '@services/redux/features/order/orderApi'
import { useAppSelector } from '@services/redux/hooks'
import { PaginationMeta, SortCustomer } from '@Types/global.types'
import { CustomerData } from '@Types/order.types'
import { useEffect, useMemo, useRef, useState } from 'react'
export type FilterDataType = {
  customer: string
  wilaya: string
  date: Date | null
  nbr_purchase: {
    min: number
    max: number
  }
  total_purchase: {
    min: number
    max: number
  }
}

const initialFilter = {
  customer: '',
  wilaya: '',
  date: null,
  nbr_purchase: {
    min: 0,
    max: 0,
  },
  total_purchase: {
    min: 0,
    max: 0,
  },
}
const UserCustomerScreenPresenter = () => {
  const userState = useAppSelector((state) => state.user)
  const seller = userState.data?.seller
  const storeId = seller?.stores[0]?.id
  const [currentPage, setCurrentPage] = useState(1)
  const [customers, setCustomers] = useState<CustomerData[]>([])
  const [searchText, setSearchText] = useState('')
  const { data: wilayasData } = useGetAllWilayasQuery({})
  const [searchCriteria, setSearchCriteria] = useState([])
  const [filterData, setFilterData] = useState<FilterDataType>(initialFilter)
  const [checked, setChecked] = useState<SortCustomer | null>(null)
  const {
    data: customersData,
    isLoading: customersIsLoading,
    isFetching,
    refetch,
  } = useGetSellerCompletedCustomersQuery<{
    data: { data: CustomerData[]; meta: PaginationMeta }
    isLoading: boolean
    isFetching: boolean
  }>(
    {
      sellerId: storeId,
      amount: 15,
      page: currentPage,
      searchQuery: searchText,
      searchCriteria,
      sort: checked?.order ? { order: checked.order, orderBy: checked.orderBy } : undefined,
    },
    { refetchOnMountOrArgChange: true }
  )

  const handleSearch = (value: string) => {
    setSearchText(value)
  }
  useEffect(() => {
    if (customersData?.data && !customersIsLoading && !isFetching) {
      setCustomers((prevCustomers) =>
        currentPage === 1 ? customersData?.data : [...prevCustomers, ...customersData?.data]
      )
    }
  }, [customersData, currentPage])
  const convertFilterDataToApiFormat = (filterData: FilterDataType) => {
    const result = []

    // Ajouter les wilayas si elles existent
    if (filterData.wilaya) {
      result.push({
        field: 'order_user_wilaya_code',
        value: filterData.wilaya,
      })
    }
    // Ajouter le nom du client s'il existe
    if (filterData.customer) {
      result.push({
        field: 'user_fullname',
        value: filterData.customer,
      })
    }
    // Ajouter la plage de dépenses totales si elle existe
    if (filterData.total_purchase.min || filterData.total_purchase.max) {
      const min = filterData.total_purchase.min || 0
      const max = filterData.total_purchase.max || Number.MAX_SAFE_INTEGER
      result.push({
        field: 'order_total_spent',
        value: `${min},${max}`,
      })
    }
    // Ajouter la date si elle existe
    if (filterData.date) {
      result.push({
        field: 'order_last_purchase',
        value: filterData.date.toISOString(),
      })
    }
    // Ajouter le nombre d'achats si la plage existe
    if (filterData.nbr_purchase.min || filterData.nbr_purchase.max) {
      const min = filterData.nbr_purchase.min || 0
      const max = filterData.nbr_purchase.max || Number.MAX_SAFE_INTEGER
      result.push({
        field: 'order_purchase_count',
        value: `${min},${max}`,
      })
    }
    return result
  }

  const handleFilter = () => {
    const newValue = convertFilterDataToApiFormat(filterData)
    setSearchCriteria(newValue)
    filterBottomSheetRef.current?.close()
    setCurrentPage(1)
    refetch()
  }
  const handleChange = (
    id: string | Date | FilterDataType['nbr_purchase'] | FilterDataType['total_purchase'],
    type: keyof FilterDataType
  ) => {
    setFilterData((prev) => ({
      ...prev,
      [type]: id,
    }))
  }
  const filterBottomSheetRef = useRef<BottomSheet>(null)
  const sortBottomSheetRef = useRef<BottomSheet>(null)
  const IncrementPage = () => {
    if (customersIsLoading) {
      return
    }
    if (currentPage < customersData?.meta?.pageCount) {
      setCurrentPage((prev) => prev + 1)
    }
  }
  const sortSnapPoints = useMemo(() => ['60%'], [])
  const filterSnapPoints = useMemo(() => ['80%'], [])
  const resetFilter = () => {
    setCurrentPage(1)
    setFilterData(initialFilter)
    setSearchCriteria([])
    filterBottomSheetRef.current?.close()
  }
  const handleCheckedSortValue = (value: SortCustomer) => {
    setChecked(value)
    setCurrentPage(1)
    refetch()
  }
  const handleConfirmeSort = () => {
    sortBottomSheetRef.current?.close()
  }

  const handlequery = () => {}
  return {
    customers,
    customersIsLoading,
    handleSearch,
    IncrementPage,
    filterBottomSheetRef,
    sortBottomSheetRef,
    customersData,
    checked,
    setChecked,
    sortSnapPoints,
    filterSnapPoints,
    wilayasData,
    wilayaSelected: filterData.wilaya,
    customerSelected: filterData.customer,
    filterData,
    handleChange,
    resetFilter,
    handleFilter,
    handleCheckedSortValue,
    handleConfirmeSort,
    searchText,
  }
}

export default UserCustomerScreenPresenter
