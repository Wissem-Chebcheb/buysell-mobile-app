import { CommunesRes, WilayasRes } from '@Types/wilaya.types'
import { NavigationProp } from '@react-navigation/native'
import {
  useCreateAddressMutation,
  useGetOneAddressQuery,
  useUpdateAddressMutation,
  useUpdateDefaultAddressMutation,
} from '@services/redux/features/address/addressApi'
import {
  useGetAllWilayasQuery,
  useGetCommunesByWilayaQuery,
} from '@services/redux/features/cities/citiesApi'
import { useAppSelector } from '@services/redux/hooks'
import { logError } from '@utils/firebase'
import { formatPhoneNumberAddress, formatPhoneNumberLogin } from '@utils/format'
import { exit } from '@utils/general'
import { useFormik } from 'formik'
import { t } from 'i18next'
import { useEffect, useRef, useState } from 'react'
import SelectDropdown from 'react-native-select-dropdown'
import Toast from 'react-native-toast-message'
import * as yup from 'yup'

const addressCreationValidationSchema = () => {
  return yup.object().shape({
    fullAddress: yup.string().label(t('address')).required(t('required')),
    wilayaId: yup.string().label(t('common.wilaya')).required(t('required')),
    communeId: yup.string().label(t('common.city')).required(t('required')),
    phoneNumber: yup
      .string()
      .min(10, t('phone10Digits'))
      .matches(/^0[5679]\d{8}$/, t('phone10Digits'))
      .required(t('required'))
      .label(t('phoneNumber')),
  })
}

interface AddressMutationScreenProps {
  addressId?: string
  navigation: NavigationProp<any>
}

export default function useAddressMutationScreenPresenter({
  navigation,
  addressId,
}: AddressMutationScreenProps) {
  const [existingAddressState, setExistingAddressState] = useState<any>(undefined)
  const { data: existingAddress, isLoading: existingAddressIsLoading } = useGetOneAddressQuery(
    { id: addressId as string },
    { skip: !addressId }
  )
  const { data } = useAppSelector((state) => state.user)
  const [updateDefaultAddress] = useUpdateDefaultAddressMutation()
  const [createAddressMutation, { isLoading: createAddressIsLoading }] =
    useCreateAddressMutation()
  const [updateAddressMutation, { isLoading: updateAddressIsLoading }] =
    useUpdateAddressMutation()

  let addressMutation: any
  let loadingMutation: any
  useEffect(() => {
    if (existingAddress) {
      setExistingAddressState(existingAddress)
    }
    setValues({
      communeId: data?.communeId,
      wilayaId: data?.wilayaId,
      fullAddress: data?.address.fullAddress,
      phoneNumber: formatPhoneNumberAddress(data?.phoneNumber),
    })
  }, [existingAddress])

  if (!existingAddressState) {
    addressMutation = createAddressMutation
    loadingMutation = createAddressIsLoading
  } else {
    addressMutation = updateAddressMutation
    loadingMutation = updateAddressIsLoading
  }

  const onSubmit = async (values: {
    fullAddress: string
    wilayaId: string
    communeId: string
    phoneNumber: string
  }) => {
    try {
      const data = await addressMutation({
        id: existingAddressState?.id ?? undefined,
        data: {
          fullAddress: values.fullAddress,
          wilayaId: values.wilayaId,
          communeId: values.communeId,
          phoneNumber: formatPhoneNumberLogin(values.phoneNumber),
        },
      }).unwrap()
      if (data) {
        await updateDefaultAddress({ id: data?.id }).unwrap()
        exit(navigation)
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: t('common.error'),
        visibilityTime: 4000,
      })
      logError(error)
    }
  }
  let phoneNumber = ''

  if (existingAddressState?.phoneNumber) {
    if (existingAddressState.phoneNumber.startsWith('+213')) {
      phoneNumber = existingAddressState.phoneNumber.slice(4)
    } else {
      phoneNumber = existingAddressState.phoneNumber
    }
  }
  const initialValues = {
    fullAddress: existingAddressState?.fullAddress || undefined,
    wilayaId: existingAddressState?.wilaya?.id || undefined,
    communeId: existingAddressState?.commune?.id || undefined,
    phoneNumber,
  }

  const {
    handleChange,
    setValues,
    handleBlur,
    handleSubmit,
    values,
    errors,
    touched,
    isValid,
    dirty,
  } = useFormik({
    initialValues: initialValues,
    validationSchema: addressCreationValidationSchema(),
    onSubmit: onSubmit,
    enableReinitialize: true,
  })
  const {
    data: wilayasData,
    isLoading: wilayasIsLoading,
    isSuccess: wilayasIsSuccess,
  } = useGetAllWilayasQuery({})

  const { data: communesData, isLoading: communesIsLoading } = useGetCommunesByWilayaQuery({
    id: values.wilayaId,
  })

  const wilayaDropdownRef = useRef<SelectDropdown>(null)
  const communeDropdownRef = useRef<SelectDropdown>(null)

  const [selectedWilaya, setSelectedWilaya] = useState<WilayasRes | null>(null)
  const [selectedCommune, setSelectedCommune] = useState<CommunesRes | null>(null)

  return {
    existingAddressIsLoading,
    wilayasData,
    wilayasIsLoading,
    wilayasIsSuccess,
    communesData,
    communesIsLoading,
    handleChange,
    handleBlur,
    handleSubmit,
    values,
    errors,
    touched,
    isValid,
    dirty,
    wilayaDropdownRef,
    communeDropdownRef,
    selectedWilaya,
    selectedCommune,
    setSelectedCommune,
    setSelectedWilaya,
    onSubmit,
    loadingMutation,
  }
}
