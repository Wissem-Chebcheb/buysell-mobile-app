/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useRef, useState } from 'react'
import SelectDropdown from 'react-native-select-dropdown'
import { SellerTypeEnum } from '@Types//supplier.types'

import { useAppSelector } from '@services/redux/hooks'
import { useGetAllWilayasQuery } from '@services/redux/features/cities/citiesApi'
import { CommunesRes, WilayasRes } from '@Types/wilaya.types'
import { ScrollView } from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
interface SellerInformationRegistrationProps {
  setProgress?: (progress: number) => void
  type?: SellerTypeEnum
  navigation: any
  certify: boolean
}

export default function useSellerInformationRegistrationPresenter({
  type,
  certify,
}: Readonly<SellerInformationRegistrationProps>) {
  const userState = useAppSelector((state) => state.user)

  const seller = userState?.data?.seller
  const validationStatus = seller?.status
  let allowedToEdit = true
  if (
    validationStatus &&
    validationStatus !== 'pending' &&
    validationStatus !== 'rejected' &&
    validationStatus !== 'without_document' &&
    !certify
  ) {
    allowedToEdit = false
  }
  const {
    data: wilayasData,
    isLoading: wilayasIsLoading,
    isSuccess: wilayasIsSuccess,
  } = useGetAllWilayasQuery({})

  const wilayaDropdownRef = useRef<SelectDropdown>(null)
  const communeDropdownRef = useRef<SelectDropdown>(null)
  const domaineDropdownRef = useRef<SelectDropdown>(null)

  const [selectedActivity, setSelectedActivity] = useState<any>()
  const [selectedWilaya, setSelectedWilaya] = useState<WilayasRes | null>(null)
  const [selectedCommune, setSelectedCommune] = useState<CommunesRes | null>(null)
  const scrollViewRef = useRef<ScrollView>(null)
  const scrollToTop = () => {
    scrollViewRef.current?.scrollTo({
      y: 0,
      animated: true, // Animation fluide
    })
  }
  useFocusEffect(
    useCallback(() => {
      scrollToTop()
    }, [])
  )
  return {
    seller,
    allowedToEdit,
    selectedActivity,
    selectedWilaya,
    selectedCommune,
    setSelectedActivity,
    setSelectedCommune,
    setSelectedWilaya,
    wilayasData,
    wilayasIsLoading,
    wilayasIsSuccess,
    wilayaDropdownRef,
    communeDropdownRef,
    domaineDropdownRef,
    scrollViewRef,
  }
}
