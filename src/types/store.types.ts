import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { SellerTypeEnum } from './supplier.types'
import { Address } from './wilaya.types'
import BottomSheet from '@gorhom/bottom-sheet'
import { MainStackParamList, Section, TagType } from './global.types'

export interface Store {
  id: string
  discId: string
  sellerId: string
  name: string
  type: SellerTypeEnum
  description?: string
  email: string
  phoneNumber: string
  fixePhoneNumber?: string | null
  address?: Address
  status: string
  wilayaId: string
  communeId: string
  createdAt: string
  updatedAt: string
  deletedAt?: string | null
  profilePath?: string
  coverPath?: string
  totalOffers?: number
}

export interface StoreTop {
  id: string
  storeName: string
  profilePicture?: string | null
  profilePath?: string | null
  wilayaName: string
  communeName: string
  averageRating: string | null
  reviewCount: number
  offerCount: number
  weighted_score: number | null
  favoritedByUser: boolean
  isStoreVerified?: boolean
}

export interface StoreSearchV2 {
  id: string
  storeName: string
  profilePicture: string | null
  wilayaName: string
  communeName: string
  averageRating: string | null
  reviewCount: number
  productCount: number
  weighted_score: number | null
  favoritedByUser: boolean
}

export interface StoreSearchResponse {
  stores: StoreSearchV2[]
  totalCount: number
  totalPages: number
}

export interface Task {
  clientId: string
  lastModified: string
  offerId: string
  offerTitle: string
  orderId: string
  orderStatus: 'accepted' | 'pending' | 'delivered' | 'send'
  taskStatus: 'accept' | 'deliver' | 'send'
}
export interface StoreProp {
  navigation: NavigationProp<MainStackParamList>
  loggedin: boolean
  logoutBottomSheetRef?: React.RefObject<BottomSheet>
  section: Section
  activeTag: TagType
  refetchGlobal?: boolean
}

export type TopStore = {
  id: string
  storeName: string
  profilePath: string
  type: SellerTypeEnum
  isStoreVerified: boolean
  favoritedByUser: boolean
  offerCount: number
  averageRating: string
  weighted_score: number
  reviewCount: number
  communeName: string
  communeNameAr: string
  wilayaName: string
  wilayaNameAr: string
}
