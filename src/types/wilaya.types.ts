export type WilayasRes = {
  id: string
  code: string
  name: string
  nameAr: string
  longitude: string
  latitude: string
  commune?: CommunesRes
}
export type ActivityRes = {
  id: string
  code: string
  haveChild: boolean
  label: string
}
export type CategoryRes = {
  id: string
  code: string
  haveChild: boolean
  label: string
}

export type CommunesRes = {
  id: string
  postCode: string
  name: string
  nameAr: string
  longitude: string
  latitude: string
  wilaya?: WilayasRes
}

export interface Address {
  id?: string
  wilaya: WilayasRes
  commune: CommunesRes
  fullAddress?: string
}

export interface DeliveryAddress extends Address {
  phoneNumber: string
  isDefault?: boolean
}
