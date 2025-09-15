/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useRef, useState } from 'react'
import { t } from 'i18next'
import { useSearchStoresAndProductsQuery } from '@services/redux/features/search/searchApi'
import BottomSheet from '@gorhom/bottom-sheet'
import { FilterTypeProps, OptionStoreProps, TagsProps } from '@Types/global.types'
import { useGetAllWilayasQuery } from '@services/redux/features/cities/citiesApi'
import { WilayasRes } from '@Types/wilaya.types'
import { optionsStore } from '@screens/home_page/HomeScreen.presenter'
import { AppDispatch, RootState } from '@services/redux/store'
import { useDispatch, useSelector } from 'react-redux'
import { resetFilterData, setFilterData } from '@services/redux/features/filter/filterSlice'
import { useAppSelector } from '@services/redux/hooks'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { checkAuthAndRedirect } from '@utils/general'
const heightSnapPoint = '85%'

type searchParamsProps = {
  filter: string
  data: any
}
export const objectToQueryString = (obj: any) => {
  return Object.keys(obj)
    .map((key) => {
      const value = obj[key]

      if (Array.isArray(value)) {
        return `${encodeURIComponent(key)}=${encodeURIComponent(value.join(','))}`
      }

      return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
    })
    .join('&')
}
export const useSearchResultScreenPresenter = ({
  route,
  navigation,
}: {
  route: any
  navigation: NavigationProp<ParamListBase>
}) => {
  const [activeTag, setActiveTag] = useState<string>('')
  const [tags, setTags] = useState<TagsProps[]>([])
  const filterData = useSelector((state: RootState) => state.filter)
  const { loggedin } = useAppSelector((state) => state.auth)
  const [searchParams, setSearchParams] = useState<searchParamsProps>({
    data: {
      sellerType: '',
      wilaya: '',
      maxPrice: '',
      minPrice: '',
      statut: [],
      query: '',
    },
    filter: '',
  })
  type wilayasQueryProps = {
    data: WilayasRes[]
    isSuccess: boolean
  }

  const { data: wilayasData, isSuccess: wilayasIsSuccess } =
    useGetAllWilayasQuery<wilayasQueryProps>({})
  const bottomSheetRef = useRef<BottomSheet>(null)
  const guestSheetRef = useRef<BottomSheet>(null)
  const { data: storesProductData, isLoading: productLoading } =
    useSearchStoresAndProductsQuery(searchParams.filter, {
      refetchOnMountOrArgChange: true,
    })
  useEffect(() => {
    const {
      statut,
      minPrice,
      maxPrice,
      sellerType,
      category,
      subCategory,
      activity,
      query,
      ...rest
    } = filterData
    const filteredData = {
      ...rest,
      minPrice: minPrice === '' ? 1 : parseFloat(minPrice),
      maxPrice: maxPrice === '' ? Number.MAX_SAFE_INTEGER : parseFloat(maxPrice),
      query,
    }
    if (Array.isArray(category) && category.length > 0) {
      filteredData.category = category
    }
    if (Array.isArray(subCategory) && subCategory.length > 0) {
      filteredData.subCategory = subCategory
    }
    if (Array.isArray(activity) && activity.length > 0) {
      filteredData.activity = activity
    }
    if (Array.isArray(sellerType) && sellerType.length > 0) {
      filteredData.sellerType = sellerType
    }
    const newQueryString = objectToQueryString(filteredData)
    setSearchParams({
      data: filteredData,
      filter: newQueryString,
    })
  }, [filterData])

  const filterSnapPoints = useMemo(() => [heightSnapPoint], [])
  const snapPoints = useMemo(() => ['35%'], [])
  const dispatch = useDispatch<AppDispatch>()
  const includeTags = useMemo(() => {
    const { wilaya: wilayas, sellerType: sellerTypes } = filterData || {}
    let tags: TagsProps[] = []
    if (wilayas?.length > 0 && wilayasData?.length > 0) {
      const wilayasNames: TagsProps[] = wilayasData
        .filter((wilayaData: WilayasRes) => wilayas.includes(wilayaData.id))
        .map((wilayaData: WilayasRes) => ({
          value: wilayaData.name,
          type: 'wilaya',
        }))
      tags = [...tags, ...wilayasNames]
    }
    const metaData = storesProductData?.offers?.metadata
    if (metaData) {
      const { category = [], activity = [], subCategory = [] } = metaData

      const buildTags = (list: any[], type: string) =>
        list.filter((item) => item?.code).map((item) => ({ ...item, type, value: item.label }))

      tags = [
        ...tags,
        ...buildTags(category, 'category'),
        ...buildTags(activity, 'activity'),
        ...buildTags(subCategory, 'subCategory'),
      ]
    }
    if (sellerTypes && sellerTypes?.length > 0) {
      const storesName: TagsProps[] = optionsStore
        .filter((seller: OptionStoreProps) => sellerTypes.includes(seller.value))
        .map((seller) => ({
          value: seller.title,
          type: 'sellerType',
        }))
      tags = [...tags, ...storesName]
    }
    setTags(tags)

    return wilayas?.length > 0 || (sellerTypes && sellerTypes.length > 0)
  }, [wilayasIsSuccess, storesProductData, filterData, searchParams])
  const removeTag = (tags: TagsProps[], indexToRemove: number) => {
    let newTags = [...tags]
    if (indexToRemove >= 0 && indexToRemove < newTags.length) {
      const tagTeRemove = tags[indexToRemove]
      newTags = newTags.splice(indexToRemove, 1)
      let newSearchWilaya: string[] = filterData.wilaya
      let newSearchSeller: string[] | undefined = filterData.sellerType
      let newSearchSubCategory: { label: string; code: string }[] | undefined =
        filterData.subCategory
      let newCategory = tagTeRemove.type === 'category' ? [] : filterData.category
      let newActivity = tagTeRemove.type === 'activity' ? [] : filterData.activity
      if (tagTeRemove.type === 'wilaya') {
        const tagWilaya = wilayasData.find((wilaya) => wilaya.name === tagTeRemove.value)
        newSearchWilaya = filterData.wilaya.filter((w) => w !== tagWilaya?.id?.toString())
      }
      if (tagTeRemove.type === 'sellerType') {
        const tagSeller = optionsStore.find((option) => option.title === tagTeRemove.value)
        newSearchSeller = filterData.sellerType?.filter((w) => w !== tagSeller?.value)
      }
      if (tagTeRemove.type === 'subCategory') {
        newSearchSubCategory = filterData.subCategory?.filter((w) => w !== tagTeRemove?.code)
      }
      if (tagTeRemove.type === 'category') {
        newSearchSubCategory = filterData.subCategory = []
        newTags = newTags.filter((w) => w.type !== 'subCategory')
      }
      if (tagTeRemove.type === 'activity') {
        newCategory = filterData.category = []
        newTags = newTags.filter((w) => w.type !== 'category')
        newSearchSubCategory = filterData.subCategory = []
        newTags = newTags.filter((w) => w.type !== 'subCategory')
      }
      // let newSearchData: FilterTypeProps = {
      //   minPrice: filterData.minPrice,
      //   maxPrice: filterData.maxPrice,
      //   wilaya: newSearchWilaya,
      //   sellerType: newSearchSeller,
      //   query: filterData.query,
      // }
      const { minPrice, maxPrice } = filterData
      newSearchSubCategory =
        newSearchSubCategory && newSearchSubCategory?.length > 0 ? newSearchSubCategory : []

      let newSearchData: FilterTypeProps = {
        minPrice,
        maxPrice,
        wilaya: newSearchWilaya,
        sellerType: newSearchSeller && newSearchSeller.length > 0 ? newSearchSeller : [''],
        query: filterData.query,
        subCategory: newSearchSubCategory,
        category: newCategory,
        activity: newActivity,
      }
      if (newSearchData.sellerType?.length === 0) {
        delete newSearchData.sellerType
      }
      setTags(newTags)
      // const newFilterData: FilterTypeProps = {
      //   ...filterData,
      //   wilaya: newSearchWilaya,
      //   sellerType: newSearchSeller,
      // }
      dispatch(setFilterData(newSearchData))
    }
  }
  const handleGoBack = () => {
    dispatch(resetFilterData())
    navigation.navigate('Home')
  }
  const handleDetail = (productId: string) => {
    // dispatch(resetFilterData())
    navigation.navigate('ProductDetail', { productId })
  }
  const handleDetailStore = (storeId: string) => {
    dispatch(resetFilterData())
    navigation.navigate('StoreDetail', {
      id: storeId,
      type: 'store',
    })
  }
  const navigateToCategory = () => {
    dispatch(resetFilterData())
    navigation.navigate('Category')
  }
  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', () => {
      dispatch(resetFilterData())
    })

    return unsubscribe
  }, [navigation])
  const handleAuth = () => {
    return checkAuthAndRedirect(guestSheetRef, loggedin)
  }
  return {
    filterSnapPoints,
    activeTag,
    setActiveTag,
    storesProductData,
    productLoading,
    searchText: route?.params?.searchText ?? '',
    t,
    bottomSheetRef,
    searchParams,
    setSearchParams,
    includeTags,
    setTags,
    tags,
    removeTag,
    loggedin,
    guestSheetRef,
    snapPoints,
    handleGoBack,
    handleDetail,
    handleDetailStore,
    navigateToCategory,
    handleAuth,
  }
}
