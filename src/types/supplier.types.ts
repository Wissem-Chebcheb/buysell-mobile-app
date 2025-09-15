/* eslint-disable @typescript-eslint/no-explicit-any */
export type createEnterpriseType = {
  name: string
  legalStatus: EnterpriseStatusEnum
  email: string
  phoneNumber: string
  fixePhoneNumber: string
  RCNumber?: string
  NISNumber?: string
  NIFNumber?: string
  NArticle?: string
  mainActivity: string
  address: string
  wilayaId: string
  communeId: string
  description: string
  cover?: string
  image?: string
}

export enum EnterpriseStatusEnum {
  SARL = 'SARL',
  SA = 'PP',
  EURL = 'EURL',
}

export enum SellerTypeEnum {
  ENTERPRISE = 'enterprise',
  ARTISAN = 'artisan',
  AUTO_ENTREPRENEUR = 'auto-entrepreneur',
  PARTICULAR = 'particular',
}

export type UpdateEnterpriseType = {
  tradeName?: string
  legalStatus?: EnterpriseStatusEnum
  email?: string
  phoneNumber?: string
  RCNumber?: string
  NISNumber?: string
  NIFNumber?: string
  NArticle?: string
  MainActivity?: string
  address?: string
  wilayaId?: string
  communeId?: string
}

export type createArtisanType = {
  name: string
  phoneNumber?: string
  email?: string
  address?: string
  mainActivity: string
  wilayaId?: string
  communeId?: string
  image?: any
}

export type UpdateArtisanType = {
  name?: string
  phoneNumber?: string
  email?: string
  address?: string
  mainActivity?: string
  wilayaId?: string
  communeId?: string
}
export interface SellerRes {
  NArticle: string | null
  NIFNumber: string | null
  NISNumber: string | null
  RCNumber: string | null
  address: {
    commune: { id: string; name: string; nameAr: string }
    fullAddress: string
    id: string
    wilaya: { id: string; name: string; nameAr: string }
  }
  coverPath: string | null
  discId: string
  email: string
  fixePhoneNumber: null
  id: string
  mainActivity: string
  name: string
  phoneNumber: string
  profilePath: string
  description?: string
  status: string
  stores: [
    {
      address: [Object]
      coverPath: string | null
      discId: string
      email: string
      fixePhoneNumber: string | null
      id: string
      name: string
      phoneNumber: string
      profilePath: string
      sellerId: string
      type: string
    },
  ]
  type: string
}
