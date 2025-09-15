import { SellerTypeEnum } from './supplier.types'

export interface SellerProductDetail {
  offer_id: string
  offer_disc_id: string
  offer_title: string
  offer_price: string
  offer_discount: string
  offer_status: string
  offer_total_views: number | null
  totalAmount?: string | null
  totalPrice?: string | null
  picture_id: string
  picture_path: string
  store_name: string
  offer_created_at: string
  offer_updated_at: string
}

export type TopOffer = {
  id: string
  title: string
  price: string
  discount: string
  status: string
  type: SellerTypeEnum
  averageRating: number | null
  weighted_score: number | null
  reviewCount: number
  totalViews: number
  existsInCart: boolean
  favoritedByUser: boolean
  isStoreVerified: boolean
  sellerName: string
  sellerStatus: string
  createdByFistName: string
  createdByLastName: string
  createdAt: string // ISO string
  latestRejectionReason: string | null
  pictureId: string | null
  picturePath: string | null
  pictureType: string | null
}
