import { useEffect, useRef, useState } from 'react'
import { BackHandler } from 'react-native'
import { LoginStackParamList } from '@navigation/LoginNav/LoginNavigator'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useSelector } from 'react-redux'
import colors from '@config/colors'
import { DimWidth } from '@utils/constants'
import { useFormik } from 'formik'
import { useAppDispatch, useAppSelector } from '@services/redux/hooks'
import { createEnterpriseType, SellerRes, SellerTypeEnum } from '@Types/supplier.types'
import { setUser } from '@services/redux/features/user/userSlice'
import { useGetActivitiesByTypeQuery } from '@services/redux/features/activities/activitiesApi'
import {
  enterpriseValidationSchema,
  artisanValidationSchema,
  particularValidationSchema,
} from '@utils/validation'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { DocumentPickerResponse } from '@react-native-documents/picker'
import { setOwnerEnterpriseId } from '@services/redux/features/enterprise/enterpriseSlice'
import { handleErrorSellerForm } from '@utils/general'
import { useGetCommunesByWilayaQuery } from '@services/redux/features/cities/citiesApi'
import * as yup from 'yup'
import { useDocumentUploadMutation } from '@services/redux/features/document/documentApi'
import {
  useCreateSellerMutation,
  useGetSellerProfileQuery,
  useUpdateSellerMutation,
} from '@services/redux/features/seller/sellerApi'
import { t } from 'i18next'
import Config from 'react-native-config'
import { DocumentType } from '@Types/document.types'
import {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated'
import { formatPhoneNumberLogin, setSelleAccountToUser } from '@utils/format'
import Toast from 'react-native-toast-message'
import { OptionStoreProps } from '@Types/global.types'
import { logError } from '@utils/firebase'
import { Asset } from 'react-native-image-picker'
import BottomSheet from '@gorhom/bottom-sheet'

export type SellerRegistrationScreenNavigationProp = NativeStackNavigationProp<
  LoginStackParamList,
  'SuccessfulEnterpriseRegistration'
>
const EnterpriseValidationSchema = () => {
  return yup.object().shape({
    RCFile: yup
      .string() // Validate the URI string
      .nullable()
      .optional()
      .test('fileType', t('invalidFileType'), function (value) {
        if (!value) {
          return true
        }
        const isImageOrFile = value?.startsWith('content://') || value?.startsWith('file://')
        return isImageOrFile
      }),
    AI: yup.string().label(t('taxArticleNumber')).optional().nullable(),
    NIF: yup
      .string()
      .min(15, t('minCharacters', { min: 15 }))
      .label(t('taxIdentificationNumber'))
      .optional()
      .nullable(),
    NIS: yup
      .string()
      .min(17, t('minCharacters', { min: 17 }))
      .label(t('statisticalIdentificationNumber'))
      .optional()
      .nullable(),
    RC: yup
      .string()
      .required(t('rcRequired'))
      .min(16, t('minCharacters', { min: 16 }))
      .max(16, t('maxCharacters', { max: 16 }))
      .matches(/^[a-zA-Z0-9\s\-\/]+$/, t('noSpecialChars'))
      .label(t('rcNumber')),
  })
}

const ArtisanValidationSchema = yup.object().shape({
  RCFile: yup
    .string()
    .nullable()
    .optional()
    .test('fileType', t('invalidFileType'), function (value) {
      if (!value) {
        return true
      }
      const isImageOrFile = value?.startsWith('content://') || value?.startsWith('file://')
      return isImageOrFile
    }),
})
export interface FilesFormValues {
  RCFile: File | null
  AI?: string
  NIS?: string
  NIF?: string
  RC: string
}
const EnterpriseTranslationFields = {
  RCFile: 'common.upload_RC_text',
}

const ArtisanTranslationFields = {
  RCFile: 'common.upload_artisan_card',
}
export default function useSellerRegistrationScreenPresenter({
  type,
  navigation,
  fromWithinProfile,
  sellerChosenFiscale,
  certify,
  editInfo,
}: {
  type?: SellerTypeEnum
  navigation: NavigationProp<ParamListBase>
  fromWithinProfile: boolean
  sellerChosenFiscale: boolean
  certify?: boolean
  editInfo?: boolean
}) {
  const dispatch = useAppDispatch()
  const isSeller = useSelector((state: any) => state.user.isSeller)
  const backToChooseProfile = useAppSelector((state) => state.redirect.chooseProfile)
  useEffect(() => {
    const backAction = () => {
      setActiveStep(0)
      return true
    }

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction)

    return () => backHandler.remove()
  }, [])
  const [activeStep, setActiveStep] = useState(0)
  const [loadingCreate, setLoadingCreate] = useState(false)
  const buttonTextStyle = {
    fontSize: 16,
    color: colors.white,
    fontWeight: 'bold',
    padding: 12,
    borderRadius: 8,
    alignSelf: 'stretch',
    width: DimWidth * 0.4,
    textAlign: 'center',
    backgroundColor: colors.mainColor,
    opacity: 1,
  }
  const previousTextStyle = {
    borderColor: colors.mainColor,
    borderWidth: 1,
    fontSize: 16,
    color: colors.mainColor,
    fontWeight: 'bold',
    padding: 10,
    width: DimWidth * 0.4,
    textAlign: 'center',
    borderRadius: 8,
  }
  const userState = useAppSelector((state) => state.user)
  const seller = userState?.data?.seller
  const enterpriseTranslationFields = {
    name: 'common.name_of_your_enterprise',
    email: 'common.enterprise_email',
    desc: 'common.desc_of_your_store',
  }

  const artisanTranslationFields = {
    name: 'common.name_of_your_artisan',
    email: 'common.artisan_email',
    desc: 'common.desc_of_your_store',
  }

  const autoEntrepreneurTranslationFields = {
    name: 'common.name_of_your_auto-entrepreneur',
    email: 'common.auto-entrepreneur_email',
    desc: 'common.desc_of_your_store',
  }

  interface SellerInformationRegistrationProps {
    setProgress?: (progress: number) => void
    type?: SellerTypeEnum
    navigation: any
  }

  const getPhoneSeller = () => {
    if (seller?.phoneNumber) {
      if (seller.phoneNumber?.startsWith('+213')) {
        return `0${seller.phoneNumber.slice(4)}`
      } else {
        return `0${seller.phoneNumber}`
      }
    } else if (userState.data?.phoneNumber?.startsWith('+213')) {
      return `0${userState.data?.phoneNumber?.slice(4)}`
    } else {
      return `${userState.data?.phoneNumber ?? ''}`
    }
  }
  const skipSeller = async () => {
    const documentData = new FormData()
    if (rcFileResult) {
      documentData.append('document', {
        name: rcFileResult.name,
        type: rcFileResult.type,
        uri: rcFileResult.uri,
      } as any)
      documentData.append('type', DocumentType.RC)
      await documentUploadMutation(documentData).unwrap()
    }
    dispatch(
      setUser({
        user: { ...userState.data, seller: { ...seller, status: 'pending' } },
      } as any)
    )
    if (certify) {
      navigation.navigate('SuccessfulEnterpriseRegistration', {
        fromWithinProfile: false,
        certify: true,
      })
      return
    }
    if (!fromWithinProfile) {
      navigation.navigate('SuccessfulEnterpriseRegistration', {
        fromWithinProfile: false,
      })
    } else {
      navigation.navigate('Profile')
    }
  }
  const initialValues: any = {
    name: seller?.name ? seller?.name : '',
    communeId: seller?.communeId ? seller?.communeId : userState.data?.address.commune.id,
    wilayaId: seller?.wilayaId ? seller?.wilayaId : userState.data?.address.wilaya.id,
    address: seller?.stores?.[0]?.address?.fullAddress
      ? seller?.stores?.[0]?.address?.fullAddress
      : userState.data?.address.fullAddress,
    email: seller?.email ? seller?.email : userState.data?.email,
    phoneNumber: getPhoneSeller(),
    fixePhoneNumber: seller?.fixePhoneNumber ? seller?.fixePhoneNumber : '',
    mainActivity: seller?.mainActivity ? seller?.mainActivity : '',
    description: seller?.description ? seller.description : '',
  }
  const [createSellerMutation, { isLoading: sellerMutationIsLoading }] =
    useCreateSellerMutation()
  const [updateSellerMutation, { isLoading: sellerUpdateIsLoading }] =
    useUpdateSellerMutation()
  let sellerValidationSchema: any
  let sellerFieldsTranslationStrings: { [key: string]: string }

  const sellerType = type ?? seller?.type

  const {
    data: activitiesData,
    isLoading: activitiesIsLoading,
    isSuccess: activitiesIsSuccess,
  } = useGetActivitiesByTypeQuery(
    {
      type: sellerType === SellerTypeEnum.PARTICULAR ? 'enterprise' : sellerType,
    },
    { skip: !sellerType }
  )
  // Le cas insertion
  if (type && type !== SellerTypeEnum.PARTICULAR) {
    switch (type) {
      case SellerTypeEnum.ENTERPRISE:
        sellerValidationSchema = enterpriseValidationSchema
        sellerFieldsTranslationStrings = enterpriseTranslationFields
        break

      case SellerTypeEnum.AUTO_ENTREPRENEUR:
        sellerValidationSchema = artisanValidationSchema
        sellerFieldsTranslationStrings = autoEntrepreneurTranslationFields
        break
      case SellerTypeEnum.ARTISAN:
      default:
        sellerValidationSchema = artisanValidationSchema
        sellerFieldsTranslationStrings = artisanTranslationFields
        break
    }
  }
  if (certify && type) {
    switch (type) {
      case SellerTypeEnum.ENTERPRISE:
        sellerValidationSchema = enterpriseValidationSchema
        sellerFieldsTranslationStrings = enterpriseTranslationFields
        break
      case SellerTypeEnum.AUTO_ENTREPRENEUR:
        sellerValidationSchema = artisanValidationSchema
        sellerFieldsTranslationStrings = autoEntrepreneurTranslationFields
        break

      case SellerTypeEnum.ARTISAN:
      default:
        sellerValidationSchema = artisanValidationSchema
        sellerFieldsTranslationStrings = artisanTranslationFields
        break
    }
  }
  if (seller && seller?.type !== SellerTypeEnum.PARTICULAR && !certify) {
    switch (seller?.type) {
      case SellerTypeEnum.ENTERPRISE:
        sellerValidationSchema = enterpriseValidationSchema
        sellerFieldsTranslationStrings = enterpriseTranslationFields
        break
      case SellerTypeEnum.AUTO_ENTREPRENEUR:
        sellerValidationSchema = artisanValidationSchema
        sellerFieldsTranslationStrings = autoEntrepreneurTranslationFields
        break
      case SellerTypeEnum.PARTICULAR:
        sellerValidationSchema = particularValidationSchema
        sellerFieldsTranslationStrings = autoEntrepreneurTranslationFields
        break
      case SellerTypeEnum.ARTISAN:
      default:
        sellerValidationSchema = artisanValidationSchema
        sellerFieldsTranslationStrings = artisanTranslationFields
        break
    }
  }
  const [image, setImage] = useState<Asset>()

  const [cover, setCover] = useState<Asset>()

  const [documentUploadMutation, { isLoading: documentUploadIsLoading }] =
    useDocumentUploadMutation()
  const [informationIsValid, setInformationIsValid] = useState<boolean>(false)
  const [rcFileResult, setRcFileResult] = useState<DocumentPickerResponse>()
  const scrollRef = useRef(null)
  const confirmationEditSellerRef = useRef<BottomSheet>(null)
  const onSubmit = async (values: createEnterpriseType) => {
    try {
      const fd = new FormData()
      fd.append('sellerDto[name]', values.name)
      fd.append('sellerDto[type]', sellerType)
      values.email && fd.append('sellerDto[email]', values.email)
      fd.append('sellerDto[phoneNumber]', formatPhoneNumberLogin(values.phoneNumber))
      values.fixePhoneNumber &&
        fd.append('sellerDto[fixePhoneNumber]', values?.fixePhoneNumber)
      values.mainActivity && fd.append('sellerDto[mainActivity]', values.mainActivity)
      values.description && fd.append('sellerDto[description]', values.description)
      fd.append('addressDto[fullAddress]', values?.address)
      fd.append('addressDto[wilayaId]', values.wilayaId)
      fd.append('addressDto[communeId]', values.communeId)
      if (image?.uri && values?.image) {
        fd.append('profile', {
          name: image.fileName,
          type: image.type,
          uri: image.uri,
        } as any)
      }
      if (cover?.uri && values?.cover) {
        fd.append('cover', {
          name: cover.fileName,
          type: cover.type,
          uri: cover.uri,
        } as any)
      }
      // data.imageCover && fd.append('cover', data.imageCover[0])
      if (seller) {
        const data = await updateSellerMutation({ data: fd, id: seller.id }).unwrap()
        // if (certify && type !== SellerTypeEnum.PARTICULAR) {
        // data = await updateParticular({ data: formData, id: seller.id }).unwrap()
        // } else if (seller?.type === SellerTypeEnum.ENTERPRISE) {
        //   data = await sellerMutation({
        //     id: seller?.id,
        //     enterpriseData: formData,
        //     type: sellerType,
        //   }).unwrap()
        // } else {
        //   data = await sellerMutation({
        //     id: seller?.id,
        //     enterpriseData: formData,
        //   }).unwrap()
        // }

        if (data) {
          const newData = setSelleAccountToUser(data)
          const { seller: sellerPrev, ...prev } = userState.data
          dispatch(
            setUser({
              user: {
                seller: newData,
                ...prev,
              },
            } as any)
          )
          fromWithinProfile && !certify && navigation.navigate('Profile')
        }
      } else {
        const data: SellerRes = await createSellerMutation(fd).unwrap()
        if (data) {
          dispatch(
            setOwnerEnterpriseId({
              id: data.id,
            })
          )
          dispatch(
            setUser({
              user: {
                ...userState.data,
                seller: setSelleAccountToUser(data),
              },
            })
          )
          // dispatch(
          //   setUser({
          //     user: {
          //       seller: setSelleAccountToUser(data),
          //     },
          //   } as any)
          // )
        }
      }
      setInformationIsValid(false)
      setActiveStep(1)
      if (scrollRef.current) {
        scrollRef?.current?.scrollTo({ y: 0, animated: true })
      }
    } catch (error: any) {
      logError(error)
      setInformationIsValid(true)
      setActiveStep(0)
      handleErrorSellerForm({ error })
    }
  }
  let isEnterprise
  if (type) {
    isEnterprise = type === SellerTypeEnum.ENTERPRISE
  } else {
    isEnterprise = seller?.type === SellerTypeEnum.ENTERPRISE
  }

  const [sellerProfileState, setSellerProfileState] = useState<any>(null)
  const { data: sellerProfileData } = useGetSellerProfileQuery(
    { id: seller?.id as string },
    { skip: !seller?.id, refetchOnMountOrArgChange: true }
  )
  useEffect(() => {
    if (sellerProfileData) {
      if (type && sellerProfileData?.type !== type) {
        setFieldValue('mainActivity', null)
      }
      setSellerProfileState(sellerProfileData)
      seller?.profilePath &&
        setImage({
          name: 'profilePath',
          type: 'image/jpg',
          uri: `${Config.BASE_URL}/${seller?.profilePath}`,
          fileCopyUri: null,
          size: 0,
        })
      if (sellerProfileData.coverPath) {
        setCover({
          name: 'cover',
          type: 'image/jpg',
          uri: `${Config.BASE_URL}/${sellerProfileData?.coverPath}`,
          fileCopyUri: null,
          size: 0,
        })
      }
    }
  }, [sellerProfileData])
  const initialValuesFiscale: FilesFormValues = {
    RCFile: null,
    RC: sellerProfileState?.RCNumber || undefined,
    AI: sellerProfileState?.NArticle || undefined,
    NIF: sellerProfileState?.NIFNumber || undefined,
    NIS: sellerProfileState?.NISNumber || undefined,
  }
  const onSubmitFiscale = async (values: FilesFormValues) => {
    try {
      const documentData = new FormData()
      if (rcFileResult) {
        documentData.append('document', {
          name: rcFileResult.name,
          type: rcFileResult.type,
          uri: rcFileResult.uri,
        } as any)
        documentData.append('type', DocumentType.RC)
        await documentUploadMutation(documentData)
          .unwrap()
          .catch((error) => logError(error))
      }

      if (values.RC || values.NIF || values.NIS || values.AI) {
        const fd = new FormData()
        values.RC && fd.append('sellerDto[RCNumber]', values.RC)
        values.NIF && fd.append('sellerDto[NIFNumber]', values.NIF)
        values.NIS && fd.append('sellerDto[NISNumber]', values.NIS)
        values.AI && fd.append('sellerDto[NArticle]', values.AI)
        const updateData: SellerRes = await updateSellerMutation({
          id: seller?.id ?? '',
          data: fd,
        }).unwrap()
      }
      dispatch(
        setUser({
          user: {
            ...userState.data,
            seller: {
              ...userState?.data?.seller,
              status: 'pending',
            },
          },
        })
      )
      if (sellerChosenFiscale) {
        navigation.navigate('Profile')
      } else if (fromWithinProfile) {
        navigation.navigate('SuccessfulEnterpriseRegistration', {
          fromWithinProfile: true,
        })
      } else {
        navigation.navigate('SuccessfulEnterpriseRegistration', {
          fromWithinProfile: false,
        })
      }
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: t('common.error'),
        visibilityTime: 4000,
      })
      logError(error)
    }
  }
  const handleRCInput = (text: string) => {
    handleChangeFiscale('RC')(text)
  }
  let sellerFiscaleInformationValidationSchema: any
  let translationFields: any
  if (isEnterprise) {
    sellerFiscaleInformationValidationSchema = EnterpriseValidationSchema
    translationFields = EnterpriseTranslationFields
  } else {
    sellerFiscaleInformationValidationSchema = ArtisanValidationSchema
    translationFields = ArtisanTranslationFields
  }
  const {
    handleChange: handleChangeFiscale,
    handleBlur: handleBlurFiscale,
    handleSubmit: handleSubmitFiscale,
    values: valuesFiscale,
    errors: errorsFiscale,
    touched: touchedFiscale,
    isValid: isValidFiscale,
    dirty: dirtyFiscale,
  } = useFormik({
    initialValues: initialValuesFiscale,
    validationSchema: sellerFiscaleInformationValidationSchema,
    onSubmit: onSubmitFiscale,
    enableReinitialize: true,
  })
  const {
    handleChange,
    handleBlur,
    handleSubmit,
    values,
    setFieldValue,
    errors,
    touched,
    isValid,
    dirty,
  } = useFormik({
    initialValues: initialValues,

    validationSchema: sellerValidationSchema(),
    onSubmit: onSubmit,
  })
  const { data: communesData, isLoading: communesIsLoading } = useGetCommunesByWilayaQuery({
    id: values.wilayaId,
  })

  const options: OptionStoreProps[] = [
    { title: t('common.Enterprise'), value: 'enterprise' },
    { title: t('common.Artisan'), value: 'artisan' },
    { title: t('common.particular'), value: 'particular' },
    { title: t('common.Auto-entrepreneur'), value: 'auto-entrepreneur' },
  ]
  useEffect(() => {
    if (sellerChosenFiscale) {
      setActiveStep(1)
    }
    if (fromWithinProfile) {
      navigation.setOptions({
        title: sellerChosenFiscale
          ? t('profile.seller_fiscale_info')
          : t('profile.seller_professional_info'),
      })
      return
    }

    const selletType = type ? type : seller?.type
    const seler = options.find((store) => store.value === selletType)?.title ?? ''
    navigation.setOptions({ title: seler })
  }, [navigation, type, sellerChosenFiscale, fromWithinProfile])
  const handleBackPress = () => {
    if (activeStep > 0) {
      setActiveStep((prev) => prev - 1)
      return true
    }
  }

  const backAction = () => {
    if (activeStep === 0) {
      navigation?.goBack()
      return
    } else {
      setActiveStep((prev) => prev - 1)
      return true
    }
  }
  useEffect(() => {
    const backAction1 = () => {
      return backAction()
    }
    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction1)

    return () => backHandler.remove()
  }, [activeStep])
  const opacity = useSharedValue(0)
  useEffect(() => {
    opacity.value = withDelay(500, withTiming(1, { duration: 1000 }))
  })
  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    }
  })
  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (e) => {
      if (activeStep === 0) {
        return
      }
      e.preventDefault()
      setActiveStep((prev) => prev - 1)
    })

    return unsubscribe
  }, [navigation, activeStep])
  const [dirtyFiscaleState, setDirtyFiscaleState] = useState(false)
  useEffect(() => setDirtyFiscaleState(dirtyFiscale), [dirtyFiscale])
  return {
    activeStep,
    setActiveStep,
    isSeller,
    buttonTextStyle,
    loadingCreate,
    setLoadingCreate,
    sellerFieldsTranslationStrings,
    activitiesData,
    activitiesIsLoading,
    activitiesIsSuccess,
    handleChange,
    handleBlur,
    handleSubmit,
    values,
    errors,
    touched,
    isValid,
    dirty,
    sellerMutationIsLoading: seller ? sellerUpdateIsLoading : sellerMutationIsLoading,
    setFieldValue,
    communesData,
    communesIsLoading,
    previousTextStyle,
    handleChangeFiscale,
    handleBlurFiscale,
    handleSubmitFiscale,
    valuesFiscale,
    errorsFiscale,
    touchedFiscale,
    isValidFiscale,
    dirtyFiscale,

    setRcFileResult,
    rcFileResult,
    handleRCInput,
    documentUploadIsLoading,
    translationFields,
    informationIsValid,
    seller,
    isEnterprise,
    skipSeller,
    setImage,
    image,
    backToChooseProfile,
    animatedStyle,
    handleBackPress,
    scrollRef,
    setCover,
    cover,
    confirmationEditSellerRef,
    dirtyFiscaleState,
    setDirtyFiscaleState,
  }
}
