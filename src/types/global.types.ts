/* eslint-disable @typescript-eslint/no-explicit-any */
import BottomSheet from '@gorhom/bottom-sheet'
import { BottomSheetMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import {
  useCancelUserCommandMutation,
  useCompleteUserCommandMutation,
  useCreateCommandMutation,
  useRejectOrderSellerMutation,
  useReviewUserCommandMutation,
} from '@services/redux/features/order/orderApi'
import React, { Dispatch, ReactNode, RefObject, SetStateAction } from 'react'
import {
  ImageSourcePropType,
  ScrollView,
  TextInputProps,
  StyleProp,
  TextStyle,
  ViewStyle,
} from 'react-native'
import { SharedValue } from 'react-native-reanimated'
import SelectDropdown from 'react-native-select-dropdown'
import { useDeleteAddressMutation } from '@services/redux/features/address/addressApi'
import { useDeleteDocumentMutation } from '@services/redux/features/document/documentApi'
import { SellerCustomerOrdersProps } from '@screens/seller/OrdersCustomerScreen/type'

import { SellerTypeEnum } from './supplier.types'
import { Asset } from 'react-native-image-picker'
import { ListRenderItem } from 'react-native'
import { DeliveryAddress } from './wilaya.types'
import { DeliveryPrice } from './cart.types'
import { string } from 'yup'
import { OrderDeliveyCompanyType } from './order.types'
import { TopStore } from './store.types'
import { TopOffer } from './offer.types'

export interface NavigationProps {
  navigation: NavigationProp<ParamListBase>
}
export interface VideoProps {
  discount: string
  favoritedByUser: boolean
  isProcessing: boolean
  likedByUser: boolean
  offer_id: string
  offerPictureId: string
  offerPicturePath?: string
  offerTitle: string
  price: string
  type: string
  storeId: string
  storeName: string
  storePictureId: string
  storeProfilePath?: string
  tags: Array<String>
  totalFavorites: number
  totalLikes: number
  totalShares?: number
  videoId: string
  isStoreVerified?: boolean
}
export interface VideoData {}

type SnapPoint = number | string
export type SnapPoints = SnapPoint[] | SharedValue<SnapPoint[]> | undefined
export interface CommentItemProps {
  id?: string
  name: string
  message: string
  date: string
  title: string
  reply?: any
  rating: number
  picture?: any
  isSeller?: boolean
  handleFlagComment: (commmentId: string) => void
  setPage?: any
  refetchPage?: any
  handleActionMenu?: any
  replyEdit?: boolean
  actionComment?: any
  refetchEdit: () => void
  user?: {
    uid: string
    lastName: string
    firstName: string
  }
  description?: string
  createdAt?: string
  reviewReply?: any
  scrollViewRef?: RefObject<ScrollView>
  loadingUpdateReview?: boolean
  loadingReview?: boolean
  isCreator?: boolean
  updated?: boolean
  updatedClient?: boolean
  updatedSeller?: boolean
}

export interface CommentStatsProps {
  total_evaluations: number
  total_comments: number
  reviewData: any
  averageRating: number
}
export enum FlagValues {
  FLAG1 = 'Inappropriate_content',
  FLAG2 = 'spam',
  FLAG3 = 'harassment',
  FLAG4 = 'copyright_infringement',
  FLAG5 = 'bug_report',
  FLAG6 = 'other',
}
export interface InfoBoxProps {
  title: string
  value: string
  disabled?: boolean
  rating?: boolean
}

export interface EntityInformationProps {
  id?: string
  supplierId?: string
  title: string
  disabled?: boolean
  info: string
  time?: string
  type: number
  isSeller?: boolean
  store?: any
  price?: number
  discount?: string
  shopName?: string
  totalViews?: number
  totalLikes?: number
  sellerType?: string
  Liked?: boolean
  navigation?: NavigationProp<ParamListBase>
  guestBottomSheetRef?: React.RefObject<BottomSheet>
  loggedin?: boolean
  isStoreVerified?: boolean
}

export interface ProfileimgContainerProps {
  logo: ImageSourcePropType
  disabled?: boolean
  isStoreVerified?: boolean
  type?: string
}

export interface SegmentedControllerProps {
  selectedIndex: number
  setSelectedIndex: (index: number) => void
  options: string[]
  color: string
  textSize: number
}

export interface PressableItemProps {
  icon: React.ReactNode
  text: string
  onPress: () => void
  disabled?: boolean
}

export type ConditionItemProps = {
  title: string
  text: string[]
}

export type LanguageItemProps = {
  language: string
  checked: string
  setChecked: (value: string) => void
  code: string
  styles: any
}

export type SellerStackParamList = {
  SellerTab: undefined
  AddOffers: undefined
  ViewOffre: undefined
  Home: undefined
  Profile: undefined
  Category: undefined
  AddOffer: undefined
  Orders: undefined
  ProductList: undefined
  Notification: undefined
  Message: undefined
  Discussion: undefined
  ProductSellerDetail: undefined
  EditProduct: undefined
  StoreSellerDetail: undefined
  Language: undefined
  TermCondition: undefined
  Contact: undefined
  SellerRegistration: undefined
  Preview: undefined
  OrderSellerDetail: { orderId: string }
  Tasks: undefined
  Customers: undefined
  PdfViewer: undefined
  particular: undefined
  editParticular: undefined
  SuccessfulEnterpriseRegistration: undefined
  SellerCustomerOrders: SellerCustomerOrdersProps
  vendorTypeSelection: undefined
  AddVisual: { offreId?: string }
  Delivery: undefined
  DeliveryMutation?: { deliveryId?: string }
  DeliveryPersonalMutation?: { deliveryId?: string }
  DeliveryPricing: { companyId: string; sellerId: string }
}

export type MainStackParamList = {
  Home: undefined
  Profile: undefined
  Category: {
    code: string
    label: string
    type: 'subCategory' | 'category' | 'activity'
    categoryCode?: string
  }
  Favoris: undefined
  Cart: undefined
  HomeTab: undefined
  SearchResult: undefined
  Message: undefined
  Discussion: undefined
  Notification: undefined
  Language: undefined
  TermCondition: undefined
  Orders: undefined
  OrderDetail: undefined
  StoreDetail: { id: string; type: string }
  ProductDetail: undefined
  Contact: undefined
  EditInformation: undefined
  AddressScreen: undefined
  AddressMutationScreen: undefined
  vendorTypeSelection: undefined
  SuccessfulEnterpriseRegistration: undefined
  SellerRegistration: undefined
  particular: undefined
  profileChoice: undefined
  promo: {
    slug: string
    title: string
    sortBy: string
    limit: number
    promoType: 'store' | 'offer'
  }
  Stream: {
    offerId?: string
    categoryCode?: string[]
    activityCode?: string[]
    subCategoryCode?: string[]
    orderBy?: string
  }
  TopProduct: { category?: string[]; activity?: string[]; subCategory?: string[] }
  TopArtisan: { category?: string[]; activity?: string[]; subCategory?: string[] }
  TopStore: {
    category?: string[]
    activity?: string[]
    subCategory?: string[]
    type: SellerTypeEnum
  }
  TopAutoEntrepreneur: { category?: string[]; activity?: string[]; subCategory?: string[] }
  TopStoreProduct: { storeId: string; storeName: string }
}

export interface TabScreen {
  name: keyof MainStackParamList
  component: React.ComponentType<any>
  icon: React.FC<{ color: string; focused: boolean }>
  label: string
}

export interface SellerTabScreen {
  name: keyof SellerStackParamList
  component: React.ComponentType<any>
  icon: React.FC<{ color: string; focused: boolean }>
  label: string
  isAddOfferTab?: boolean
  headerShown?: boolean
  title?: string
}
export interface SellerInfo {
  id: string
  discId: string
  sellerId: string
  name: string
  seller_type: 'enterprise' | 'artisan' | 'auto-entrepreneur' | 'particular'
  description: string
  email: string
  phoneNumber: string
  fixePhoneNumber?: string | null
  address: string
  wilayaId: string
  communeId: string
  createdAt: string
  updatedAt: string
  deletedAt?: string | null
  profilePicture: any
  wilaya: any
  commune: any
  productCount: number
  favoritedByUser: boolean
  isStoreVerified: boolean
}
export interface TipBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  handleSheetChanges?: (index: number) => void
  snapPoints: SnapPoints
  selectedProductId?: string
  setIsDisabled?: any
}
export interface StatusBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  handleSheetChanges: ((index: number) => void) | undefined
  snapPoints: SnapPoints
  selectedProductId?: string
  setIsDisabled?: any
  t: any
  status?: string
}

export interface ActionBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  handleSheetChanges: ((index: number) => void) | undefined
  snapPoints: SnapPoints
  selectedProductId?: string
  navigation?: any
  t: any
  status?: string
  statusOffer?: string
}

export interface SortBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  handleSheetChanges: ((index: number) => void) | undefined
  products: any
  setProducts: any
  onSort: (data: FilterOffersSeller | null) => void
}
export interface FilterBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  handleSheetChanges: ((index: number) => void) | undefined
  selectedProductId: string | undefined
  mainActivity: string
  onFilter: (data: FilterOffersSeller | null) => void
}

export interface ContactBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  navigation?: any
  dispatch?: any
}

export interface CartBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  navigation?: any
  reviewBottomSheetRef?: React.RefObject<BottomSheet> | null
}

export interface ReviewBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  successBottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  storeName: string
  title: string
  quantity: number
  productImage: any
  storeImage: any
  productId: string
  sellerId: string
  location: string
  orderId: string
  reviewUserOrderMutation: ReturnType<typeof useReviewUserCommandMutation>[0]
  reviewOrderIsLoading?: boolean
}

export interface ConfirmationBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  cartBottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  navigation?: any
  createOrderMutation: ReturnType<typeof useCreateCommandMutation>[0]
  selectedOffers: {
    offerId: string
    price: string
    amount: number
    deliveryCompanyId: string | null
    deliveryType: number | null
    deliveryPrice?: number
  }[]
  setSelectedOffers: Dispatch<
    SetStateAction<
      {
        offerId: string
        price: string
        amount: number
        deliveryCompanyId: string | null
        deliveryType: number | null
        deliveryPrice?: number
      }[]
    >
  >
  selectedAddressId: string
  refetch: any
  createOrderIsLoading: boolean
  toggleDrawer?: (value?: boolean) => void
  setCheckedSellers: Dispatch<SetStateAction<any>>
}

export interface DeleteConfirmationBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  deleteButtomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  deleteMutation:
    | ReturnType<typeof useDeleteAddressMutation>[0]
    | ReturnType<typeof useDeleteDocumentMutation>[0]
  refetch: any
  objectId: string
  deleteObjectLoading: boolean
  setSelectedAddressId?: Dispatch<SetStateAction<string>>
  label?: string
  onRemove?: () => void
}

export type TabItem = {
  id: number
  label: string
  disabled?: boolean
}

export interface ConfirmBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  navigation?: any
  doneBottomSheetRef: React.RefObject<BottomSheet> | null
  completeUserOrderMutation: ReturnType<typeof useCompleteUserCommandMutation>[0]
  completeOrderIsLoading: boolean
  orderDeliveryType: string
  id: string
}

export interface CancelBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  navigation?: any
  cancelUserOrderMutation: ReturnType<typeof useCancelUserCommandMutation>[0]
  cancelOrderIsLoading: boolean
  id: string
}

export interface LogoutBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  navigation: NavigationProp<ParamListBase>
  params?: any
}

export interface RemoveBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  productData: { id: string; title: string; checked: boolean } | null
  setCheckedSellers: Dispatch<SetStateAction<any>>
  setSelectedOffers: Dispatch<
    SetStateAction<
      {
        offerId: string
        price: string
        amount: number
        deliveryCompanyId: string | null
        deliveryType: number | null
        deliveryPrice?: number
      }[]
    >
  >
}

export interface RejectBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  navigation?: any
  rejectOrderMutation: ReturnType<typeof useRejectOrderSellerMutation>[0]
  rejectOrderIsLoading: boolean
  sellerId: string
  id: string
}

export interface DoneBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  doneBottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  navigation?: any
}

export interface ProfileBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  navigation?: any
  dispatch?: any
  setIsSeller?: any
  data: any
}

export interface PictureFormProps {
  bottomSheetRef: React.RefObject<BottomSheet>
  assets: any
  thumbIndex: number
  setThumbIndex: (value: number) => void
  isOpen: boolean
  setOpen: Dispatch<SetStateAction<string | boolean>>
  removeImage: (index: number) => void
  selectImage: () => void
  selectCamera: () => void
  editImage?: boolean
  removeImageLoading?: boolean
  handleBackPress?: () => void
  handleImages?: () => void
  loadingNext?: boolean
  onPrevious: () => void
  video?: Asset
  removeVideo?: () => void
  productHasVideo?: boolean
  isProcessing?: boolean
  offerId?: string
  removeLoadingVideo?: boolean
}
export interface TagsProps {
  value: string
  type:
    | keyof Pick<FilterTypeProps, 'wilaya' | 'sellerType'>
    | 'search'
    | 'activity'
    | 'category'
    | 'subCategory'
}
export interface TagItemProps {
  value: string
  removeTag: any
  tags: string[] | TagsProps[]
  index: any
  tagStyle?: ViewStyle
}

export interface AppButtonProps {
  text?: string
  onPress?: () => void
  style?: ViewStyle | ViewStyle[]
  backgroundColor?: string
  icon?: ReactNode
  itemsDirection?: 'row' | 'row-reverse' | 'column' | 'column-reverse'
  padding?: number
  borderRadius?: number
  textStyle?: TextStyle | TextStyle[]
  children?: ReactNode
  disabled?: boolean
  loading?: boolean
  loadingColor?: string
}

export interface PhoneNumberInputProps {
  width?: number | string
  inputProps?: Omit<TextInputProps, 'style'>
  inputStyle?: TextStyle
  error?: string
  alignSelf?: 'flex-start' | 'flex-end' | 'center' | 'stretch'
  editable?: boolean
}

export enum TypeImage {
  PRIMARY_PICTURE = 'product_primary_picture',
  SECONDE_PICTURE = 'product_secondary_picture',
}

export interface FormComponentProps {
  categoryDropdownRef: React.RefObject<SelectDropdown>
  subcategoryDropdownRef: React.RefObject<SelectDropdown>
  deliveryDropdownRef: React.RefObject<SelectDropdown>
  activitiesData: any[]
  categories: any[]
  hasPersonalDelivery: boolean
  deliveryCompanies: any[]
  deleteDeliveryCompany: (companyId: string) => void
  handleSubmit: any
  reset: any
  control: any
  setValue: any
  errors: any
  onSubmit: any
  watch?: any
  tags: string[]
  setTags: Dispatch<SetStateAction<string[]>>
  t: any
  navigation: any
  status?: string
  sellerType?: string
  loadingNext?: boolean
  resetField?: any
}

export interface MessageCardProps {
  logo?: ImageSourcePropType
  title: string
  message: string
  time: string
  notification?: boolean
  onPress: () => void
  label?: string
  lastMessage?: any
}
export type OrderOption = {
  label: string
  value: string
  isCompleted?: boolean
}
export interface NotificationCardProps {
  logo: ImageSourcePropType
  title: string
  message: string
  time: string
  notification?: boolean
  onPress: () => void
  type: string
}

export interface NotificationIconProps {
  icon: 'message' | 'bell'
  size?: number
  count?: number
  loggedin?: boolean
  isLoadingAlerts?: boolean
  onPress: () => void
}

export interface MainContainerProps {
  children: ReactNode
}

export interface HeaderProps {
  activeTag: string
  setActiveTag: (tag: string) => void
  includeTags: boolean
  includeIcons?: boolean
  searchText?: string
  navigation: NavigationProp<ParamListBase>
  categoriesData?: any
  bottomSheetRef?: React.RefObject<BottomSheet> | null
  notificationFilter?: number | string
  handleAuth?: () => boolean
}

export interface TopContentSectionProps {
  title: string
  data: any
  renderItem: any
  navigationPath: string
  selectedCategory?: string
  disabled?: boolean
  loading?: boolean
  navigation?: NavigationProp<ParamListBase>
  onNavigate?: () => void
  handleSeeAll?: () => void
  hideViewAll?: boolean
}

export interface TopIemsProps {
  data: any[]
  renderItem: ListRenderItem<any> | null | undefined
  isLoading: boolean
  isFetching: boolean
  navigation: NavigationProp<ParamListBase>
  onRefresh: () => void
  loadMore: () => void
  guestSheetRef: React.RefObject<BottomSheet>
  snapPoints: SnapPoints
}

export interface CategoryItem {
  id: string | number
  name: string
  icon: React.ReactElement
}

export interface SideBarProps {
  items: CategoryItem[]
  handleSelected: (card: cardSelectedProps | null) => void
  activeItem: BreadcrumbProps | null
  activeName: 'activity' | 'category' | 'subCategory' | 'subCategory-list'
  currentTitle: string
  handleBreadcrumb: () => void
  loading: boolean
}

export type cardSelectedProps = {
  code: string
  label: string
}
export type BreadcrumbProps = {
  activity?: cardSelectedProps
  category?: cardSelectedProps
  subCategory?: cardSelectedProps
}
interface BaseItem {
  id: string
  logo: ImageSourcePropType
  title: string
  rating: number
  totalRatings: number
}

export interface ProductItem extends BaseItem {
  storeName: string
  price: number | string
  percentage: number
}

export interface StoreItem extends BaseItem {
  description: string
  number: number
  disabled: boolean
}

export interface RatingProps {
  rating: number
  totalRatings: number
  isTop?: boolean
  isRight?: boolean
}

export interface PromoProps {
  percentage: number
  isLeft: boolean
  style?: ViewStyle
}

export interface PrimaryCardProps {
  id: string
  logo: ImageSourcePropType
  title: string
  description: string
  number?: number
  rating: number
  totalRatings: number
  type: number
  isGrid?: boolean
  isFavorited?: boolean
  onPress?: () => void
  navigation?: NavigationProp<ParamListBase>
  loggedin?: boolean
  logoutBottomSheetRef: React.RefObject<BottomSheet> | null
  isStoreVerified?: boolean
}

export type CartItemProps = {
  id: string
  title: string
  price: string
  discount: string
  image: ImageSourcePropType
  storeName: string
  storeId: string
  isStoreVerified?: boolean
  deliveryPrice: DeliveryPrice
  deliveryMode: 'none' | 'personal' | 'company'
  amount?: number
  setAmount?: Dispatch<SetStateAction<number>>
  updateAmountToOfferMutation: any
  t: (key: string) => string
  deliveries: {
    offerId: string
    deliveryType: number | null
    deliveryCompanyId: string | null
    home: string | null
    stopdesk: string | null
  }[]
  isFavorite: boolean
  navigation: NavigationProp<ParamListBase>
  checkedItem: boolean
  removeBottomSheetRef: React.RefObject<BottomSheet>
  setProductData: Dispatch<
    SetStateAction<{ id: string; title: string; checked: boolean } | null>
  >
  setSelectedOffers: Dispatch<
    SetStateAction<
      {
        offerId: string
        price: string
        amount: number
        deliveryCompanyId: string | null
        deliveryType: number | null
        deliveryPrice?: number
      }[]
    >
  >
  setSellerChecked: (checked: boolean) => void
  offerIdsDelivrey?: any[]
  delivery?: string | null
}

export interface ActionCardProps {
  offerTitle: string
  time: string
  type: string
  orderId: string
  navigation: NavigationProp<ParamListBase>
}

export type ProductItemDetailProps = {
  id: string
  title: string
  views: number
  image: ImageSourcePropType
  status: string
  price: number
  discount: string
  totalprice: string
  totalamout: string
  storeName?: string
  createdAt: string
  updateAt: string
  t: any
  deliveryMode?: 'persona' | 'company' | 'none'
  deliveryCompany?: Array<{ designation: string; name: string }>
  rejectionReason?: string
  hasNoImage?: boolean
}

export type OrderItemProps = {
  title: any
  number: number
  id: string
  image: ImageSourcePropType
  qty?: number
  status: string
  full?: boolean
  uuid?: string
  storeName?: string
  price: number
  onPress?: () => void
  isSeller?: boolean
  storePicture?: any
  date: string
  fullName?: string
  user?: any
  rejected?: any
  t: any
  address?: any
  deliveryAddress?: DeliveryAddress
  deliveryCompany?: OrderDeliveyCompanyType
  containerStyle?: StyleProp<ViewStyle>
  selecteds?: string[]
  onChecked?: (id: string) => void
  discount?: number
  province?: string
  city?: string
  createdAt?: string
  updatedAt?: string
  isStoreVerified?: boolean
  deliveryPrice?: number
  total: number
  hasNoImage?: boolean
  sellerType?: 'enterprise' | 'artisan' | 'auto-entrepreneur' | 'particular'
}

export interface TypographyProps {
  [key: string | number]: any
  direction: 'rtl' | 'ltr'
}

export interface StoreDetailProps {
  navigation: NativeStackNavigationProp<ParamListBase>
  route?: any
  product?: any
  isOverview?: boolean
  onPrevious?: () => void
  handleOpenPublishBottomSheet?: () => void
  isLimitForSeller?: boolean
}

export interface StoreSellerDetailProps {
  navigation: NavigationProp<ParamListBase>
}

export interface ProductCardProps {
  id?: string
  logo: ImageSourcePropType
  title: string
  price: number | string
  discount: number | string
  storeName: string | number
  rating: number
  totalRatings: number
  type: number
  percentage: number
  vue?: number
  isGrid?: boolean
  isSeller?: boolean
  seller_type?: string
  isFavorited?: boolean
  isInCart?: boolean
  navigation?: NavigationProp<ParamListBase>
  onPress?: () => void
  loggedin?: boolean
  isStoreVerified?: boolean
  logoutBottomSheetRef: RefObject<BottomSheet> | null
}
export interface FavoriteBadgeProps {
  id?: any
  sellerId?: any
  initialStar?: boolean
  onPress?: () => void
  isLeft: boolean
  isFavorited?: boolean
  isInCart?: boolean
  logoutBottomSheetRef: React.RefObject<BottomSheet> | null
  loggedin?: boolean
}

type HomeScreenNavigationProp = BottomTabNavigationProp<ParamListBase, 'Home'>

export interface HomeScreenProps {
  navigation: HomeScreenNavigationProp
}
export interface FilterTypeProps {
  wilaya: Array<string>
  activity?: []
  sellerType?: Array<string>
  statut?: (0 | 1)[]
  maxPrice: string
  minPrice: string
  query: string
  order: 'ASC' | 'DESC'
  category?: []
  subCategory: { code: string; label: string }[]
}
export interface OptionStoreProps {
  title: string
  value: 'enterprise' | 'artisan' | 'auto-entrepreneur' | 'particular'
}

export interface OrdersProps {
  id: string
  discId: string
  userUid: string
  supplierId: string
  status: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  amount: number
  commandOffers: CommandOfferProps[]
  user: UserProps
  store?: {
    id: string
    name: string
    profilePath: any
  }
  address: {
    fullAddress: string
    wilaya: {
      name: string
      nameAr: string
    }
    commune: {
      name: string
      nameAr: string
    }
  }
}
export type SortCustomer = {
  label: string
  orderBy: string
  order: string
  value: string
}
export interface UserProps {
  uid: string
  firstName: string
  lastName: string
  profilePath: string | null
}
interface CommandOfferProps {
  price: string
  discount: string
  description: string
  amount: number
  offer: {
    title: string
    pictures: any[]
  }
}

export interface ReviewsProps {
  setChecked: any
  productId: string
  page: number
  FlagbottomSheetRef: React.RefObject<BottomSheet>
}

export enum ErrorCode {
  DUPLICATED_EMAIL = 'DUPLICATED_EMAIL',
  DUPLICATED_PHONE = 'DUPLICATED_PHONENUMBER',
  DUPLICATED_NAME = 'DUPLICATED_NAME',
}
export interface ReelProps {
  videoId: string
  isProcessing: boolean
  path: string
  offer_id: string
  offerTitle: string
  offerPictureId?: string
  price: string
  discount?: string
  storeProfilePath: string
  tags: string[]
  favoritedByUser: boolean
  likedByUser: boolean
  totalLikes: number
  totalShares: number
  storeId: string
  storeName: string
  storePic?: string
  sellerType?: string
  commentCount: number
  isStoreVerified?: boolean
}
export interface FilterOffersSeller {
  subcategory: string
  status: string
  createdByName: string
  orderBy: 'createdAt' | 'views'
  searchQuery?: string
}

export type PaginationMeta = {
  page: number
  take: number
  itemCount: number
  pageCount: number
  hasPreviousPage: boolean
  hasNextPage: boolean
}
export interface StepProps {
  name: string
  detail: string
}
export interface ReelsResponse extends infiniteQueryResponse<ReelProps> {
  videos: ReelProps[]
  metadata: { hasNextPage: boolean; hasPreviousPage: boolean; currentPage: number }
}
export interface infiniteQueryResponse<T> {
  data: T[]
  metadata: { hasNextPage: boolean; hasPreviousPage: boolean; currentPage: number }
}
export interface infiniteResponseOffers {
  page: number
  totalPages: number
  totalCount: number
  offers: []
}
export interface infiniteResponseStores {
  page: number
  totalPages: number
  totalCount: number
  stores: []
}

export interface infiniteTopStoresResponse {
  stores: TopStore[]
  currentPage: number
  totalPages: number
  totalCount: number
}
export interface infiniteTopOffersResponse {
  offers: TopOffer[]
  currentPage: number
  totalPages: number
  totalCount: number
}
export interface infinitePromoStoresResponse {
  items: TopStore[]
  currentPage: number
  totalPages: number
  totalCount: number
}
export interface infiniteTopStoreOffersResponse {
  offers: TopOffer[]
  page: number
  totalPages: number
  totalCount: number
  soldOffers: string
}
export interface mixedItem {
  code: string
  data: {
    id: string
    code: string
    label: string
    type: 'enterprise'
    categoryCode?: string
  }
  entity: 'activity' | 'category' | 'sub-category'
  filterType: 'page' | 'link'
}

export interface Section {
  id: string
  content: null
  createdAt: string
  desktopapp: boolean
  endpoint: string
  filters: {
    amount?: number
    type?: 'auto-entrepreneur' | 'enterprise'
    limit?: number
    orderBy?: string
    order?: 'DESC' | 'ASC'
    sellerType?: string[]
    category?: string[]
    activity?: string[]
    subCategory?: string[]
    categoryCode?: string
    subCategoryCode?: string[]
    activityCode?: string[]
    store?: string
    sortBy?: 'DESC' | 'ASC'
    promoId?: string
  }
  promo: {
    type: 'store' | 'offer'
    slug: string
  }
  items: []
  mixedItems: mixedItem[]
  mobileapp: boolean
  order: number
  settings: { filterType: 'link' | 'page'; hideLang?: boolean }
  title: string
  title_i18: { ar: string; en: string; fr: string }
  type:
    | 'taxonomies'
    | 'category'
    | 'videos'
    | 'stores-top'
    | 'stores'
    | 'offers-top'
    | 'offers'
    | 'activity'
    | 'single-store'
    | 'selected-offers'
    | 'selected-stores'
  updatedAt: string
}
export interface Page {
  createdAt: string
  id: string
  isActive: boolean
  sections: Section[]
  title: string
  type: 'homepage'
  updatedAt: string
}
export interface HomePageResponse {
  pages: Page[]
}
export type TagType = { value: string; type: 'activity' | 'category' | 'subCategory' } | null
export type MediaType = { path: string; type: 'image' | 'video' }
