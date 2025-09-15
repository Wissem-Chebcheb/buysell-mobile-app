import {
  useGetAllWilayasQuery,
  useGetCommunesByWilayaQuery,
} from '@services/redux/features/cities/citiesApi'
import { useAppSelector } from '@services/redux/hooks'
import { UserFormValues } from '@Types/auth.types'
import { CommunesRes, WilayasRes } from '@Types/wilaya.types'
import i18next from 'i18next'
import { useRef, useState } from 'react'
import SelectDropdown from 'react-native-select-dropdown'

export const useFormUserPresenter = ({ values }: { values: UserFormValues }) => {
  const [open, setOpen] = useState<boolean>(false)
  const userState = useAppSelector((state) => state.user)
  const {
    data: wilayasData,
    isLoading: wilayasIsLoading,
    isSuccess: wilayasIsSuccess,
  } = useGetAllWilayasQuery({})
  const wilayaDropdownRef = useRef<SelectDropdown>(null)
  const communeDropdownRef = useRef<SelectDropdown>(null)
  const { data: communesData } = useGetCommunesByWilayaQuery(
    {
      id: values.wilayaId ?? '',
    },
    { skip: !values.wilayaId }
  )
  const wilayaSelected = wilayasData?.find(
    (wilaya: WilayasRes) => wilaya?.id === values.wilayaId
  )
  const communeSelected = communesData?.find(
    (commune: CommunesRes) => commune?.id === values.communeId
  )
  const isLangAr = i18next.language === 'ar'
  return {
    wilayaDropdownRef,
    communeDropdownRef,
    open,
    setOpen,
    wilayasData,
    wilayasIsLoading,
    wilayasIsSuccess,
    communesData,
    userState,
    communeSelected,
    wilayaSelected,
    isLangAr,
  }
}
