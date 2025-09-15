import { string } from 'yup'
import {
  WilayasRes as Wilaya,
  CommunesRes as Commune,
  DeliveryAddress,
  Address,
} from './wilaya.types'
import { SellerTypeEnum } from './supplier.types'

interface Store {
  id: string
  name: string
  seller: {
    id: string
    type: string
  }
  type: 'enterprise' | 'artisan' | 'auto-entrepreneur' | 'particular'
  profilePath?: string
  profilePicture: {
    id: string
  }
  address: Address
  wilaya: Wilaya
  commune: Commune
  isStoreVerified?: boolean
}
export interface User {
  id: string
  firstName: string
  lastName: string
  phoneNumber: string | null
  address: Address
  profilePicture: string | null
  wilaya?: Wilaya
  commune?: Commune
}

interface Picture {
  id: string
  name: string
  path: string
  type: string
  createdAt: string
  updatedAt: string
  deletedAt: string | null
}

export interface Offer {
  id: string
  title: string
  description: string
  price: string
  discount?: string
  pictures: Picture[]
}

export interface OrderItems {
  id?: string
  amount: number
  price: string
  discount?: string
  offer: Offer
}

export interface Order {
  orderItems: OrderItems[]
  orderStatusVersions?: OrderStatusVersions[]
  oldAddress: DeliveryAddress | null
  oldPhoneNumber: string | null
  createdAt: string
  deletedAt: string | null
  discId: string
  id: string
  status: string
  store: Store
  storeId: string
  updatedAt: string
  user: User
  userId: string
  deliveryCompanyId: string | null
  deliveryType: number
  deliveryCompany?: OrderDeliveyCompanyType | null
  deliveryCompanyName?: string | null
  deliveryAddress?: DeliveryAddress
  rejectedOrder?: { reason?: string | null } | null
  priceDetails: {
    price: string
    amount: number
    discount: string
    deliveryPrice: string
    total: number
  }
}

export interface Customer {
  uid: string
  firstName: string
  lastName: string
  birthdate: string
  gender: 'male' | 'female'
  phoneNumber: string | null
  email: string
  signInProvider: string
  address: Address
  validated: boolean
  onBoarded: boolean
  isBecomeSeller: boolean
  createdAt: string
  updatedAt: string
  deletedAt: string | null
  wilayaId: string
  communeId: string
}

export interface CustomerResponse {
  customers: Customer[]
  totalCount: number
  totalPages: number
}

export interface OrderStatusVersions {
  createdAt: string
  createdBy?: string
  id: string
  status: string
}
export type DeliveryCompany = {
  id: string
  designation: string
}
type DeliveryParcelOrder = {
  id: string
  order: Order
}
export type Tracking = {
  id: string
  trackingId: string
  status: string
  deliveryCompany: DeliveryCompany
  amount: string
  deliveryParcelOrders: DeliveryParcelOrder[]
  deliveryPrice: string
  deliveryType: string
}

export interface CreateParcelDto {
  deliveryAddressId: string
  orderItemId: string
  userId: string
}
export type SlipItem = {
  size: 'small' | 'large'
  trackingId: string | null
}

export interface CustomerData {
  user_id: string
  wilaya_name: string
  wilaya_name_ar: string
  fullname: string
  totalSpent: string
  numberOfPurchaseItem: string
  lastDatePurchase: string
}

export enum OrderDeliveyType {
  PERSONAL = 'PERSONAL',
  COMPANY = 'COMPANY',
  NONE = 'NONE',
}

export interface OrderDeliveyCompanyType extends DeliveryCompany {
  name?: string
  deliveryProvider?: { name: string }
}
