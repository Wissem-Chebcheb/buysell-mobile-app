import { useUpdateAmountToOfferMutation } from '@services/redux/features/shoppingCart/shoppingCartApi'
import { Dispatch, SetStateAction } from 'react'
import { Address } from './wilaya.types'

export type QuantityContainerProps = {
  amount: number
  setAmount: Dispatch<SetStateAction<number>>
  id?: string
  updateAmountToOfferMutation?: ReturnType<typeof useUpdateAmountToOfferMutation>[0]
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

interface Store {
  id: string
  discId: string
  sellerId: string
  name: string
  type: string
}

export interface DeliveryPrice {
  deliveryCompanyId: string | null
  deliveryPersonalId: string | null
  home: string | null
  stopdesk: string | null
  cancel: string | null
}

interface Offer {
  id: string
  discId: string
  title: string
  description: string
  details: string | null
  tags: string[]
  price: string
  discount: string
  status: string
  createdAt: string
  updatedAt: string
  deletedAt: string | null
  categoryCode: string
  subCategoryCode: string
  pictures: Picture[]
  favoritedByUser: boolean
  deliveryPrice: DeliveryPrice
  deliveryMode: 'none' | null | 'company' | 'personal'
}

export interface CartLine {
  cartLineId: string
  id: string
  amount: number
  initialAdditionPrice: string
  offer: Offer
}

interface User {
  id: string
  address: Address
}

export interface Cart {
  id: string
  storeId: string
  storeDiscId: string
  storeName: string
  storeType: string
  sellerId: string
  user: User
  cartLines: CartLine[]
  price: number
}
