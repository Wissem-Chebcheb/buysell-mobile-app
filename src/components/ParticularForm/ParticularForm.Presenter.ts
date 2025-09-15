import { useAppDispatch, useAppSelector } from '@services/redux/hooks'
import { particularValidationSchema } from '@utils/validation'
import { useFormik } from 'formik'
import { useEffect, useRef, useState } from 'react'
import { setUser } from '@services/redux/features/user/userSlice'
import { NavigationProps } from '@Types/global.types'
import Toast from 'react-native-toast-message'
import { t } from 'i18next'
import {
  useCreateSellerMutation,
  useGetSellerProfileQuery,
  useUpdateSellerMutation,
} from '@services/redux/features/seller/sellerApi'
import Config from 'react-native-config'
import { setOwnerEnterpriseId } from '@services/redux/features/enterprise/enterpriseSlice'
import {
  useGetAllWilayasQuery,
  useGetCommunesByWilayaQuery,
} from '@services/redux/features/cities/citiesApi'
import SelectDropdown from 'react-native-select-dropdown'
import { CommunesRes, WilayasRes } from '@Types/wilaya.types'
import { handleErrorSellerForm } from '@utils/general'
import { formatPhoneNumberLogin, setSelleAccountToUser } from '@utils/format'
import { logError } from '@utils/firebase'
import { Asset } from 'react-native-image-picker'
import BottomSheet from '@gorhom/bottom-sheet'
interface ParticularFormProps {
  name: string
  cover: string
  image: string
  description: string
  wilayaId: string
  communeId: string
  address: string
  email: string
  phoneNumber: string
  fixePhoneNumber: string
}

const useParticularFormPresenter = ({
  navigation,
  modeEdit,
}: {
  navigation: NavigationProps
  modeEdit?: boolean
}) => {
  const [createParticular, { isLoading: loadingCreate }] = useCreateSellerMutation()
  const [updateParticular, { isLoading: loadingUpdate }] = useUpdateSellerMutation()
  const [image, setImage] = useState<Asset | null>()
  const [cover, setCover] = useState<Asset | null>()
  const userState = useAppSelector((state) => state.user)
  const seller = userState?.data?.seller
  const dispatch = useAppDispatch()

  const getPhoneSeller = () => {
    if (seller?.phoneNumber) {
      if (seller.phoneNumber.startsWith('+213')) {
        return seller.phoneNumber.slice(4)
      } else {
        return seller.phoneNumber
      }
    } else if (userState.data?.phoneNumber?.startsWith('+213')) {
      return userState.data?.phoneNumber.slice(4)
    } else {
      return userState.data?.phoneNumber
    }
  }
  const updateParticularData = async ({ formData }: { formData: FormData }) => {
    const data = await updateParticular({
      id: seller?.id,
      data: formData,
    }).unwrap()
    if (data) {
      const { profilePath, ...restData } = setSelleAccountToUser(data)
      dispatch(
        setUser({
          user: {
            ...userState.data,
            seller: {
              ...restData,
              profilePath: data?.profilePath ? data.profilePath : seller?.profilePath,
            },
          },
        } as any)
      )
      Toast.show({
        type: 'success',
        text1: t('particular.msg_success_edit'),
        visibilityTime: 4000,
      })
      if (modeEdit) {
        navigation.navigate('Profile')
      } else {
        navigation.navigate('SuccessfulEnterpriseRegistration', {
          fromWithinProfile: false,
        })
      }
    }
  }

  const createParticularData = async ({ formData }: { formData: FormData }) => {
    const data = await createParticular(formData).unwrap()
    if (data) {
      dispatch(
        setOwnerEnterpriseId({
          id: data.id,
        })
      )
      Toast.show({
        type: 'success',
        text1: t('particular.msg_success_add'),
        visibilityTime: 4000,
      })
      dispatch(setUser({ user: { ...data, seller: setSelleAccountToUser(data) } } as any))
      navigation.navigate('SuccessfulEnterpriseRegistration')
    }
  }
  let resolvedAddress = ''

  if (seller?.stores?.[0]?.address?.fullAddress) {
    resolvedAddress = seller.stores[0].address.fullAddress
  } else if (userState.data?.address.fullAddress) {
    resolvedAddress = seller?.address ?? ''
  }
  const initialValues: any = {
    name: seller?.name
      ? seller?.name
      : `${userState.data?.firstName} ${userState.data?.lastName}`,
    communeId: seller?.communeId ? seller?.communeId : userState.data?.address.commune.id,
    wilayaId: seller?.wilayaId ? seller?.wilayaId : userState.data?.address.wilaya.id,
    address: resolvedAddress,
    email: seller?.email ? seller?.email : userState.data?.email,
    phoneNumber: getPhoneSeller(),
    fixePhoneNumber: seller?.fixePhoneNumber ? seller?.fixePhoneNumber : '',
    description: seller?.description ? seller.description : '',
  }
  const onSubmit = async (props: ParticularFormProps) => {
    try {
      const formData = new FormData()
      formData.append('sellerDto[type]', 'particular')
      formData.append('sellerDto[name]', props?.name)
      props?.description && formData.append('sellerDto[description]', props?.description)
      formData.append('addressDto[communeId]', props.communeId)
      formData.append('addressDto[wilayaId]', props.wilayaId)
      formData.append('addressDto[fullAddress]', props.address)
      formData.append('sellerDto[email]', props.email)
      formData.append('sellerDto[phoneNumber]', formatPhoneNumberLogin(props.phoneNumber))
      props.fixePhoneNumber &&
        formData.append('sellerDto[fixePhoneNumber]', props?.fixePhoneNumber)
      formData.append('sellerDto[mainActivity]', '30EC583345')
      if (image?.uri && props?.image) {
        formData.append('profile', {
          name: image.fileName,
          type: image.type,
          uri: image.uri,
        } as any)
      }
      if (cover && props?.cover) {
        formData.append('cover', {
          name: cover.fileName,
          type: cover.type,
          uri: cover.uri,
        } as any)
      }
      if (seller) {
        await updateParticularData({ formData })
      } else {
        await createParticularData({ formData })
      }
    } catch (error) {
      logError(error)
      handleErrorSellerForm({ error })
    }
  }
  const {
    data: wilayasData,
    isLoading: wilayasIsLoading,
    isSuccess: wilayasIsSuccess,
  } = useGetAllWilayasQuery({})
  const { data, isLoading: loadingData } = useGetSellerProfileQuery(
    {
      id: seller?.id,
      type: seller?.type,
    },
    { skip: !seller?.id }
  )
  const {
    handleChange,
    handleBlur,
    handleSubmit,
    values,
    errors,
    touched,
    setValues,
    isValid,
    dirty,
    setFieldValue,
  } = useFormik({
    initialValues: initialValues,
    validationSchema: particularValidationSchema(),
    onSubmit: onSubmit,
  })
  const { data: communesData, isLoading: communesIsLoading } = useGetCommunesByWilayaQuery({
    id: values.wilayaId,
  })
  const wilayaDropdownRef = useRef<SelectDropdown>(null)
  const communeDropdownRef = useRef<SelectDropdown>(null)
  const [selectedWilaya, setSelectedWilaya] = useState<WilayasRes | null>(null)
  const [selectedCommune, setSelectedCommune] = useState<CommunesRes | null>(null)
  const backToChooseProfile = useAppSelector((state) => state.redirect.chooseProfile)
  useEffect(() => {
    const unsubscribe = navigation?.addListener('beforeRemove', (e) => {
      if (backToChooseProfile && !userState.data) {
        e.preventDefault()
        navigation?.navigate('profileChoice')
      }
    })

    return unsubscribe
  }, [navigation, backToChooseProfile])
  useEffect(() => {
    if (!loadingData) {
      if (seller?.profilePath) {
        setImage({
          name: 'profilePath',
          type: 'image/jpg',
          uri: `${Config.BASE_URL}/${data?.profilePath}`,
          fileCopyUri: null,
          size: 0,
        })
      }
      if (data?.coverPath) {
        setCover({
          name: 'coverPath',
          type: 'image/jpg',
          uri: `${Config.BASE_URL}/${data?.coverPath}`,
          fileCopyUri: null,
          size: 0,
        })
      }
    }
  }, [loadingData])
  useEffect(() => {
    if (wilayasData && values.wilayaId) {
      const wilaya = wilayasData.find((w: any) => w.id === values.wilayaId)
      if (wilaya) setSelectedWilaya(wilaya)
    }
  }, [wilayasData, values.wilayaId])
  useEffect(() => {
    if (communesData && values.communeId) {
      const commune = communesData.find((c: any) => c.id === values.communeId)
      if (commune) setSelectedCommune(commune)
    }
  }, [communesData, values.communeId])
  const confirmationBottomSheetRef = useRef<BottomSheet>(null)
  return {
    image,
    setImage,
    handleChange,
    handleBlur,
    handleSubmit,
    values,
    errors,
    touched,
    isValid,
    dirty,
    cover,
    setCover,
    loadingMutation: modeEdit ? loadingUpdate : loadingCreate,
    setValues,
    loadingData,
    setFieldValue,
    wilayasIsSuccess,
    wilayasIsLoading,
    wilayasData,
    communesIsLoading,
    communesData,
    wilayaDropdownRef,
    communeDropdownRef,
    setSelectedCommune,
    selectedCommune,
    setSelectedWilaya,
    selectedWilaya,
    confirmationBottomSheetRef,
  }
}

export default useParticularFormPresenter
