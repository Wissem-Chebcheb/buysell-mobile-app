/* eslint-disable @typescript-eslint/no-explicit-any */
import topStyles from '@components/TopContentSection/style'
import {
  BottomTabNavigationEventMap,
  BottomTabNavigationProp,
} from '@react-navigation/bottom-tabs'
import {
  useFocusEffect,
  EventListenerCallback,
  ParamListBase,
  useRoute,
  RouteProp,
  useIsFocused,
} from '@react-navigation/native'
import {
  useGetAllCategoriesQuery,
  useGetAllSubCategoriesOfCategoryQuery,
  useGetCategoriesByActivityQuery,
} from '@services/redux/features/activities/activitiesApi'
import {
  useSearchAllProducts1InfiniteQuery,
  useSearchAllStoresPaginateInfiniteQuery,
} from '@services/redux/features/search/searchApi'
import i18next, { t } from 'i18next'
import { useState, useCallback, useEffect, useRef, useMemo } from 'react'
import { categoryStyles } from './style'
import BottomSheet from '@gorhom/bottom-sheet'
import { useAppSelector } from '@services/redux/hooks'
import { BreadcrumbProps, cardSelectedProps, MainStackParamList } from '@Types/global.types'
import { useGetActivitiesNotEmptyQuery } from '@services/redux/features/cities/citiesApi'
import { checkAuthAndRedirect } from '@utils/general'

const heightSnapPoint = '85%'
export const useCategoryScreenPresenter = ({
  navigation,
}: {
  navigation: BottomTabNavigationProp<ParamListBase, 'Category'>
}) => {
  type CatgoryRouteProp = RouteProp<MainStackParamList, 'Category'>
  const route = useRoute<CatgoryRouteProp>()
  const { data: activityData } = useGetActivitiesNotEmptyQuery()
  const [isGrid, setIsGrid] = useState<boolean>(true)
  const [selectedIndex, setSelectedIndex] = useState(1)
  const styles = categoryStyles(isGrid)
  const productStyle = topStyles(i18next.language)
  const options = [t('tab.sellers'), t('tab.offers')]
  const { loggedin } = useAppSelector((state) => state.auth)
  const [activeItem, setActiveItem] = useState<BreadcrumbProps | null>(null)
  const [activeName, setActiveName] = useState<
    'activity' | 'category' | 'subCategory' | 'subCategory' | 'subCategory-list'
  >('activity')
  const { data: categoriesByActivityData, refetch: refeshCategories } =
    useGetCategoriesByActivityQuery(
      { code: activeItem?.activity?.code, notEmpty: true },

      { skip: !activeItem || (activeItem.activity?.code && activeName !== 'category') }
    )

  const { data: categoriesData } = useGetAllCategoriesQuery({ notEmpty: true })
  const { data: subCategoriesData } = useGetAllSubCategoriesOfCategoryQuery(
    { code: activeItem?.category?.code, notEmpty: true },
    {
      skip:
        !activeItem ||
        (activeItem?.category?.code &&
          activeName !== 'subCategory' &&
          !route.params?.categoryCode),
    }
  )
  const params = useMemo(() => {
    return {
      category:
        activeItem?.category?.code && activeName === 'subCategory'
          ? [activeItem.category?.code]
          : [],
      activity:
        activeItem?.activity?.code && activeName === 'category'
          ? [activeItem.activity?.code]
          : [],
      subCategory:
        activeItem?.subCategory?.code && activeName === 'subCategory-list'
          ? [activeItem.subCategory?.code]
          : [],
    }
  }, [activeItem, activeName])
  const [forceLoading, setForceLoading] = useState(true)
  const {
    data: productResult,
    isLoading: loadingProduct,
    refetch: productRefetch,
    isFetching: fetchingProducts,
    hasNextPage: hasMoreProducts,
    fetchNextPage: fetchMoreProducts,
  } = useSearchAllProducts1InfiniteQuery(
    {
      ...params,
    },
    { refetchOnMountOrArgChange: true }
  )
  const products = productResult?.pages.flatMap((page: any) => page?.offers) ?? []
  const {
    data: storeResult,
    isLoading: loadingStore,
    refetch: storeRefetch,
    isFetching: fetchingStore,
    hasNextPage: hasMoreStore,
    fetchNextPage: fetchMoreStore,
  } = useSearchAllStoresPaginateInfiniteQuery(
    {
      ...params,
    },
    { refetchOnMountOrArgChange: true }
  )
  const stores = storeResult?.pages.flatMap((page: any) => page?.stores) ?? []
  const bottomSheetRef = useRef<BottomSheet>(null)
  const guestSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['40%'], [])
  const filterSnapPoints = useMemo(() => [heightSnapPoint], [])

  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      productRefetch()
      storeRefetch()
      resetNavigationMethod()
    })
    return unsubscribe
  }, [navigation])
  useFocusEffect(
    useCallback(() => {
      productRefetch()
      storeRefetch()
      // setActiveItem(route.params?.categoryCode || '')
    }, [])
  )
  useEffect(() => {
    if (route.params?.code) {
      const { type, code, label } = route.params
      if (type === 'activity') {
        setActiveName('category')
        setActiveItem({ activity: { code, label } })
      } else if (type === 'category') {
        const categorie = categoriesData?.find((cat) => cat.code === route.params?.code)
        setActiveItem({
          category: { code: categorie?.code, label: categorie?.label },
          activity: { code: categorie?.activity?.code, label: categorie?.activity?.label },
        })
        setActiveName('subCategory')
      } else {
        setActiveName('subCategory-list')
        const categorie = categoriesData?.find(
          (cat) => cat.code === route.params?.categoryCode
        )
        setActiveItem({
          subCategory: { code, label },
          category: { code: categorie?.code, label: categorie?.label },
          activity: { code: categorie?.activity?.code, label: categorie?.activity?.label },
        })
      }
    }
  }, [route.params, categoriesData])
  useFocusEffect(
    useCallback(() => {
      const listener: EventListenerCallback<BottomTabNavigationEventMap, 'tabPress'> = (e) => {
        resetNavigationMethod()
        e.preventDefault()
      }

      const unsubscribe = navigation.addListener('tabPress', listener)

      return unsubscribe
    }, [navigation])
  )

  const resetNavigationMethod = () => {
    setActiveName('activity')
    setActiveItem(null)
    navigation.setParams({ code: null, label: null })
  }
  const isFocused = useIsFocused()
  useEffect(() => {
    !isFocused && resetNavigationMethod()
  }, [isFocused])
  const loadStores = () => {
    if (hasMoreStore && !loadingStore && storeResult?.pages[0].totalPages) {
      fetchMoreStore()
    }
  }

  const loadProducts = () => {
    if (hasMoreProducts && !loadingProduct) {
      fetchMoreProducts()
    }
  }

  // const refeshProduct = () => {
  //   // paginateProducts !== 1 ? setPaginateProducts(1) : productRefetch()
  //   ref
  // }
  const cards = useMemo(() => {
    setForceLoading(true)
    if (activeName === 'activity') {
      setForceLoading(false)
      return activityData
    }
    if (activeName === 'category') {
      setForceLoading(false)

      return categoriesByActivityData
    }
    if (['subCategory-list', 'subCategory'].includes(activeName)) {
      setForceLoading(false)

      return subCategoriesData
    }
  }, [activityData, categoriesByActivityData, subCategoriesData, activeName])

  const handleSelected = (card: cardSelectedProps | null) => {
    if (card) {
      if (activeName === 'activity') {
        setActiveName('category')
        setActiveItem((prev) => ({
          ...prev,
          activity: card,
          category: undefined,
        }))
        return
      }
      if (activeName === 'category') {
        setActiveName('subCategory')
        setActiveItem((prev) => ({
          ...prev,
          category: card,
        }))
        return
      }
      if (['subCategory-list', 'subCategory'].includes(activeName)) {
        setActiveName('subCategory-list')
        setActiveItem((prev) => ({
          ...prev,
          subCategory: card,
        }))
        return
      }
    } else {
      if (['subCategory', 'subCategory-list'].includes(activeName)) {
        setActiveName('subCategory')
        setActiveItem((prev) => ({
          ...prev,
          subCategory: undefined,
        }))
      } else {
        setActiveName('activity')
        setActiveItem(null)
      }
    }
  }
  const currentTitle = useMemo(() => {
    if (!activeName || activeName === 'activity') return t('common.all')
    if (activeItem?.activity?.code && activeName === 'category')
      return activeItem.activity.label
    if (activeItem?.category?.code && activeName === 'subCategory')
      return activeItem.category.label
    if (activeItem?.subCategory?.code) return activeItem.subCategory.label
    return ''
  }, [activeItem, activeName])
  const handleBreadcrumb = () => {
    if (
      activeItem?.category?.code &&
      ['subCategory', 'subCategory-list'].includes(activeName)
    ) {
      setActiveName('category')
      setActiveItem((prev) => ({
        ...prev,
        subCategory: undefined,
      }))
    } else if (activeItem?.activity?.code && activeName === 'category') {
      setActiveName('activity')
      setActiveItem((prev) => ({
        ...prev,
        category: undefined,
        subCategory: undefined,
      }))
    }
  }

  const refreshPage = () => {
    productRefetch()
    storeRefetch()
    resetNavigationMethod()
  }
  const handleAuth = () => {
    return checkAuthAndRedirect(guestSheetRef, loggedin)
  }
  return {
    loadStores,
    loadProducts,
    refeshProducts: refreshPage,
    refeshStores: refreshPage,
    styles,
    productStyle,
    isGrid,
    setIsGrid,
    options,
    selectedIndex,
    setSelectedIndex,
    categoriesByActivityData,
    activeItem,
    setActiveItem,
    activeName,
    setActiveName,
    t,
    bottomSheetRef,
    filterSnapPoints,
    loadingProduct,
    loadingStore,
    loggedin,
    guestSheetRef,
    snapPoints,
    fetchingStore,
    fetchingProducts,
    products,
    stores,
    forceLoading,
    cards,
    handleSelected,
    currentTitle,
    handleBreadcrumb,
    handleAuth,
  }
}
