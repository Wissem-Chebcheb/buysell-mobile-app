/* eslint-disable @typescript-eslint/no-explicit-any */
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { SellerTypeEnum } from './supplier.types'

export type User = {
  id: string
  email?: string
  firstName?: string
  lastName?: string
  phoneNumber?: string
  onBoarded?: boolean
  createdAt?: string
  updatedAt?: string
  artisan?: {
    id: string
    email?: string
    phoneNumber?: string
  }
  ownEnterprise?: {
    id: string
    tradeName: string
    email?: string
    phoneNumber?: string
    profilePath: any
  }
}

export type artisanRes = {
  id: string
  ownerId: string
  tradeMark: string
  email?: string
  phoneNumber?: string
  address?: string
  wilayaId?: string
  communeId?: string
  MainActivity?: string
  Specialization?: string
  validated: boolean
  createdAt?: Date
  updatedAt?: Date
}

export type TokensType = {
  accessToken: {
    token: string
    expiresIn: number
  }
  refreshToken: {
    token: string
    expiresIn: number
  }
}

export type UserRes = {
  user: {
    id: string
    firstName?: string
    lastName?: string
    email?: string
    phoneNumber?: string
    address: {
      commune: {
        id: string
        name: string
        nameAr: string
        zipCode: string
      }
      wilaya: {
        id: string
        name: string
        nameAr: string
      }
      fullAddress: string | null
    }
    createdAt: string
    updatedAt: string
    communeId?: string
    wilayaId?: string
    validated: boolean
    onBoarded?: boolean
    isBecomeSeller?: boolean
    seller?: {
      id: string
      name: string
      type: string
      mainActivity: string
      email: string
      phoneNumber?: string
      fixePhoneNumber?: string
      status?: string
      address?: string
      profilePath?: any
      stores?: any
      wilayaId?: any
      communeId?: any
      deletedAt: string
    }

    // artisan?: {
    //   id: string
    //   email?: string
    //   phoneNumber?: string
    // }
    // ownEnterprise?: {
    //   mainActivity: string
    //   stores: any
    //   address: string
    //   id: string
    //   name: string
    //   email?: string
    //   phoneNumber?: string
    //   profilePath: any
    // }
  }
  tokens: TokensType
}

export type UserUpdateRequest = {
  userDto: {
    firstName?: string
    lastName?: string
    birthdate?: Date
    gender?: string
    email?: string
    phoneNumber?: string
    onBoarded?: boolean
    isBecomeSeller: boolean
  }
  addressDto?: {
    fullAddress: string
    communeId: string
    wilayaId: string
  }
  //TODO update user img
}

export type UserProfileRes = {
  id: string
  firstName?: string
  lastName?: string
  email?: string
  phoneNumber?: string
  address?: string
  createdAt: string
  updatedAt: string
  communeId?: string
  wilayaId?: string
  validated: boolean
  artisan?: {
    id: string
    email?: string
    phoneNumber?: string
  }
  ownEnterprise?: {
    id: string
    tradeName: string
    email?: string
    phoneNumber?: string
  }
}

export interface LoginFormValues {
  phoneNumber?: string
  email?: string
}

export type OTPVerificationScreenProps = {
  phoneNumber?: string
  email?: string
}

export type LoginStackParamList = {
  Otp: OTPVerificationScreenProps
  Home: undefined
  Welcome: undefined
  EmailSignIn: { email: string }
  SuccessfulOtp: undefined
  userRegistration: undefined
  profileChoice: undefined
  vendorTypeSelection: undefined
  EnterpriseRegistration: undefined
  SuccessfulEnterpriseRegistration: undefined
  ArtisanRegistration: undefined
  SellerRegistration: { type?: SellerTypeEnum }
  TermCondition: undefined
  main: undefined
}

export type OtpScreenNavigationProp = NativeStackNavigationProp<
  LoginStackParamList,
  'SuccessfulOtp',
  'userRegistration'
>

export interface WelcomeScreenProps {
  navigation: OtpScreenNavigationProp
}

export interface UserFormValues {
  firstName: string | undefined
  lastName: string | undefined
  email?: string | undefined
  birthDay?: Date | undefined
  gender: 'male' | 'female'
  onBoarded: boolean
  wilayaId: string | undefined
  communeId: string | undefined
  phoneNumber?: string
}

export interface UserInfoRegistrationProps {
  navigation: OtpScreenNavigationProp
}
