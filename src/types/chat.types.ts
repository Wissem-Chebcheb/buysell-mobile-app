import { UserRes } from './auth.types'
import { Address } from './wilaya.types'

interface StoreSocket {
  id: string
  discId: string
  enterpriseId: string
  sellerId: string
  name: string
  description: string
  email: string
  phoneNumber: string
  address: Address
  wilayaId: string
  communeId: string
  createdAt: string
  updatedAt: string
  deletedAt: string | null
  profilePath: string | null
}

export interface SocketRoom {
  id: string
  createdBy: string
  sellerId: string
  createdAt: string
  updatedAt: string
  store: StoreSocket
  lastMessage: {
    id: string
    text: string
    userId: string
    roomId: string
    senderType: string
    createdAt: string
    updatedAt: string
    notViewedByUserCount?: number
    notViewedBySellerCount?: number
  }
  users: UserRes[]
}

export interface Message {
  id: string
  text: string
  userId: string
  roomId: string
  senderType: string
  createdAt: string // You might want to use Date instead if you're dealing with actual Date objects
  updatedAt: string // Same as above
  userViewed?: string
  sellerViewed?: string
}

export interface RoomsRes {
  rooms: SocketRoom[]
  totalPages: number
}
