export interface SellerDeliveryCompanyInput {
  sellerId: string
  deliveryCompanyId: string
  wilayaId: string
  communeId: string
  label?: string
  accessKey: string
  accessToken: string
  username: string
  password: string
}

export interface SellerDeliveryCompany {
  id: string
  deliveryCompanyId: string
  wilayaId: string
  communeId: string
  label?: string
  accessKey: string
  accessToken: string
  sellerId: string
  username: string
  password: string
  pricing: boolean
  isActive: boolean
  createdAt?: string
  updatedAt?: string
  deletedAt?: string | null
}

export interface PersonalDelivery {
  deliveries: DeliveryItem[]
  id?: string
  sellerId?: string
  wilayaIds?: (string | undefined)[]
  isActive?: boolean
  createdAt?: string
  updatedAt?: string
  deletedAt?: string | null
}
export interface DeliveryCompany {
  id: string
  designation: string
  url: string
  name: string
  pricing: boolean
  createdAt: string
  updatedAt: string
  deletedAt: string | null
  deliveryProvider: DeliveryProvider
  createSellerDeliveryCompanyDto: string[]
}

export interface DeliveryProvider {
  id: string
  name: string
  endPointApi: string
  routes: {
    add_package?: Route
    tracking?: Route
    pricing?: Route
  }
  createdAt: string
  updatedAt: string
  deletedAt: string | null
}

interface Route {
  route: string
  path_variable: string
  params: string
  body?: boolean // Présent uniquement pour 'add_package'
}

export interface DeliveryItem {
  id?: string
  wilayaId: string
  price: number
  deliveryTime: number
  isActive?: boolean
  createdAt?: string
  updatedAt?: string
  deletedAt?: string | null
}

export interface PricingData {
  wilayaArrivalName: string
  home: string
  stopdesk: string
  eta?: string
}
