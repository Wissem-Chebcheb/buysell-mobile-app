/* eslint-disable-next-line no-prototype-builtins */
import BottomSheet from '@gorhom/bottom-sheet'
import { yupResolver } from '@hookform/resolvers/yup'

import {
  useGetParticularCategoriesQuery,
  useGetCategoriesByActivityQuery,
} from '@services/redux/features/activities/activitiesApi'
import {
  useCreateProductMutation,
  useGetProductForSellerQuery,
  usePublishProductMutation,
  useUpdateProductMutation,
  useDeleteDeliveryOfferCompanyMutation,
} from '@services/redux/features/product/productApi'
import notifee from '@notifee/react-native'

import { useGetCheckMeansDeliveryCompanyQuery } from '@services/redux/features/sellerDeliveryCompany/sellerDeliveryCompanyApi'
import { useAppSelector } from '@services/redux/hooks'
import { TypeImage } from '@Types/global.types'
import { getFileName } from '@utils/format'
import { offerValidationSchema } from '@utils/validation'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Alert, BackHandler, PermissionsAndroid, Platform } from 'react-native'
import Config from 'react-native-config'
import { Asset, launchCamera, launchImageLibrary } from 'react-native-image-picker'
import SelectDropdown from 'react-native-select-dropdown'
import Toast from 'react-native-toast-message'
import {
  useCreateVideoMutation,
  useRemoveVideoMutation,
} from '@services/redux/features/stream/streamApi'
import { useFocusEffect } from '@react-navigation/native'
import { request, PERMISSIONS } from 'react-native-permissions'
import { showUploadNotification } from '../../../notifeeConfig'
import { logError } from '@utils/firebase'
import { isFileTooLarge } from '@utils/general'

export function useOffreWizard({
  navigation,
  data,
  backFromCamera,
  picture,
  isEdit,
  saveData,
}: {
  navigation: any
  data?: any
  backFromCamera?: boolean
  isEdit?: boolean
  saveData?: boolean
  picture?: string
}) {
  const { t } = useTranslation()
  const [product, setProduct] = useState<any>()
  const [tags, setTags] = useState<string[]>([])
  const categoryDropdownRef = useRef<SelectDropdown>(null)
  const subcategoryDropdownRef = useRef<SelectDropdown>(null)
  const deliveryDropdownRef = useRef<SelectDropdown>(null)
  const PublishBottomSheetRef = useRef<BottomSheet>(null)
  const [assets, setAssets] = useState<any[]>([])
  const [video, setVideo] = useState<Asset>()

  const [isOpen, setIsOpen] = useState<boolean | string>(false)
  const [thumbIndex, setThumbIndex] = useState(0)
  const [loading, setLoading] = useState<boolean>(false)
  const [productId, setProductId] = useState<string | undefined>()

  const snapPoints = useMemo(() => ['70%'], [])
  const userState = useAppSelector((state) => state.user)
  const isSeller = userState.data?.seller
  const sellerId = isSeller?.id
  const activityCode = isSeller?.mainActivity
  const { data: activitiesData } = useGetCategoriesByActivityQuery({
    code: activityCode ?? '',
  })
  const RemoveVideoBottomSheetRef = useRef<BottomSheet>(null)
  const { data: CheckMeansDeliverydata, refetch: refetchCheckDelivery } =
    useGetCheckMeansDeliveryCompanyQuery({ sellerId }, { skip: !sellerId })

  const [deleteDeliveryOfferCompanyMutation] = useDeleteDeliveryOfferCompanyMutation()
  const deleteDeliveryCompany = async (companyId: string) => {
    if (productId) {
      try {
        const res = await deleteDeliveryOfferCompanyMutation({
          offerId: productId,
          companyId,
        }).unwrap()
        if (res) {
          Toast.show({
            type: 'success',
            text1: `Suppression avec succès!`,
            visibilityTime: 4000,
          })
        }
      } catch (err) {
        Toast.show({
          type: 'error',
          text1: `une erreur est survenue lors de la suppression`,
          visibilityTime: 4000,
        })
        logError(err)
      }
    }
  }
  const { data: categories } = useGetParticularCategoriesQuery({})
  const {
    setValue,
    handleSubmit,
    control,
    reset,
    resetField,
    watch,

    formState: { errors, isDirty },
  } = useForm({ resolver: yupResolver(offerValidationSchema()) })
  const bottomSheetRef = useRef<BottomSheet>(null)
  const [activeStep, setActiveStep] = useState(0)
  const [publishProductMutation, { isLoading: publishProductLoading }] =
    usePublishProductMutation()
  const [createProductMutation, { isLoading: createProductIsLoading }] =
    useCreateProductMutation()
  const [updateProductMutation, { isLoading: updateProductIsLoading }] =
    useUpdateProductMutation()

  const [offerLimit, setOfferLimit] = useState(false)
  const handleColoseModal = () => {
    setOfferLimit(false)
    navigation.navigate('ProductList')
    reset()
    resetField('categoryCode')
    resetField('subCategoryCode')
  }
  const onSubmit = async (data: any) => {
    if (!isDirty) {
      setActiveStep(1)
      return
    }
    setLoading(true)

    const getDeliveryMode = () => {
      if (data.withPersonalDelivery) return 'personal'
      if (data.deliveryCompanyIds?.length > 0) return 'company'
      return 'none'
    }
    const appendIfPresent = (key: string, value: any) => {
      if (value) formData.append(key, value)
    }

    const formData = new FormData()
    const deliveryMode = getDeliveryMode()

    if (!productId) {
      formData.append('storeId', isSeller?.stores[0].id)
    }

    appendIfPresent('title', data.title)
    appendIfPresent('description', data.description)
    appendIfPresent('price', data.price)
    appendIfPresent('discount', data.discount)
    appendIfPresent('receipt', data.devisCondition)
    appendIfPresent('delivery', data.delivery)
    appendIfPresent('categoryCode', data.categoryCode)
    appendIfPresent('subCategoryCode', data.subCategoryCode)
    appendIfPresent('activityCode', userState?.data?.seller?.mainActivity)
    formData.append('deliveryMode', deliveryMode)
    ;(data?.deliveryCompanyIds ?? []).forEach((id: string) => {
      formData.append('deliveryCompanyIds[]', id)
    })
    ;(tags ?? []).forEach((tag: string) => {
      formData.append('tags[]', tag)
    })

    try {
      const result = productId
        ? await updateProductMutation({ formData, id: productId }).unwrap()
        : await createProductMutation(formData).unwrap()

      if (result?.offer) {
        setProduct(result.offer)
        setProductId(result.offer.id)
        setActiveStep(1)
      }
    } catch (error) {
      if (error?.data?.code === 'create_offer/max_limit') {
        setOfferLimit(true)
      } else {
        Toast.show({
          type: 'error',
          text1: t('common.error'),
          visibilityTime: 4000,
        })
      }
      logError(error)
    } finally {
      setLoading(false)
    }
  }
  const [createVideo] = useCreateVideoMutation()
  const handleImages = async () => {
    setLoading(true)

    // Upload vidéo si présente
    if (video?.uri && productId) {
      const formDataVideo = new FormData()
      formDataVideo.append('offerId', productId)
      formDataVideo.append('video', {
        name: video.fileName,
        type: video.type,
        uri: video.uri,
      })

      await showUploadNotification()
      createVideo(formDataVideo)
        .unwrap()
        .then(async (data) => {
          setVideo({ id: data?.videoId })
          await notifee.displayNotification({
            title: t('stream.video_ready'),
            body: t('stream.upload_completed'),
            android: { channelId: 'default-channel-id' },
          })
        })
        .catch((err) => {
          logError(err)
          Toast.show({
            type: 'error',
            text1: err?.status === 413 ? t('common.file_too_large') : t('stream.error'),
            visibilityTime: 4000,
          })
        })
        .finally(() => {
          notifee.cancelNotification('video').catch(console.error)
        })
    }

    // Gestion des images
    if (assets.length > 0) {
      const formData = new FormData()
      const minImage = assets[thumbIndex]
      const newAssets = assets.filter((asset) => !asset.hasOwnProperty('id'))

      const hasNewImages = newAssets.length > 0
      const isPrimaryImageChanged = !minImage.hasOwnProperty('id')
      // Si aucun changement, on ne soumet rien

      if (!hasNewImages && !isPrimaryImageChanged) {
        setActiveStep((prev) => prev + 1)
        setLoading(false)
        return
      }

      // Si nouvelle image principale
      if (isPrimaryImageChanged) {
        formData.append('primary_image', {
          name: minImage.fileName,
          type: minImage.type,
          uri: minImage.uri,
        } as any)
        newAssets.splice(thumbIndex, 1) // Pour ne pas la mettre dans secondary_images aussi
      } else {
        // Image principale déjà existante, juste switch
        formData.append('switchPrimaryImageId', minImage.id)
      }

      // Ajout des secondaires
      newAssets.forEach((asset) => {
        formData.append('secondary_images', {
          name: asset.fileName,
          type: asset.type,
          uri: asset.uri,
        } as any)
      })

      try {
        await submitImages(formData)
      } catch (error) {
        logError(error)
      } finally {
        setLoading(false)
      }

      setActiveStep((prev) => prev + 1)
    } else {
      // Aucune image, on continue quand même
      setActiveStep((prev) => prev + 1)
      setLoading(false)
    }
  }

  const submitImages = async (formData: FormData) => {
    try {
      const result = await updateProductMutation({ formData, id: productId }).unwrap()
      // setLoading(updateProductIsLoading)
      if (result) {
        setProduct(result.offer)
        setAssets(result.offer.pictures)
        result.offer.pictures.map((asset: any, index: number) => {
          if (asset?.type == TypeImage.PRIMARY_PICTURE) {
            setThumbIndex(index)
          }
        })
      }
    } catch (error) {
      // setLoading(false)
      logError(error)
    }
  }

  const removeImage = async (indexToRemove: number) => {
    // setLoading
    const imageToDelete = assets[indexToRemove]

    const newAssets = [...assets]
    if (imageToDelete?.id) {
      const formData = new FormData()
      formData.append(`deletedImagesIds[]`, imageToDelete.id)
      const result = await updateProductMutation({ formData, id: productId }).unwrap()
      if (result) {
        setProduct(result.product)
        if (indexToRemove >= 0 && indexToRemove < newAssets.length) {
          newAssets.splice(indexToRemove, 1)
        }
      }
    } else if (indexToRemove >= 0 && indexToRemove < newAssets.length) {
      newAssets.splice(indexToRemove, 1)
    }
    if (indexToRemove === thumbIndex && thumbIndex > 0) {
      setThumbIndex((prev) => prev - 1)
    } else {
      setThumbIndex(0)
    }
    setAssets(newAssets)
  }
  const handlePhotoSelection = (responseAssets: Asset[]) => {
    if (responseAssets && responseAssets.length > 0) {
      setAssets(assets.concat(responseAssets))
    }
  }

  const handleMixedSelection = (responseAssets: Asset[] | undefined) => {
    const videos = responseAssets?.filter((asset) => asset.type?.startsWith('video')) ?? []
    const images = responseAssets?.filter((asset) => asset.type?.startsWith('image')) ?? []

    if (images.length > 0) {
      setAssets(assets.concat(images))
    }

    if (videos.length > 1) {
      Toast.show({
        text1: '',
        text2: t('one_video_only'),
        type: 'error',
        visibilityTime: 4000,
      })
    } else if (videos.length === 1) {
      const video = videos[0]
      if (video?.duration <= 30) {
        handleVideoSelection(video)
      } else {
        Toast.show({
          text1: '',
          text2: t('alerts.video_desc'),
          type: 'error',
          visibilityTime: 4000,
        })
      }
    }
  }

  const selectGallery = () => {
    const mediaType: 'photo' | 'video' = isOpen === 'image' ? 'photo' : 'video'

    launchImageLibrary(
      {
        mediaType,
        selectionLimit: 9 - assets.length,
        formatAsMp4: true,
      },
      (response) => {
        if (response.didCancel) return
        const tooLarge = isFileTooLarge(response)
        if (tooLarge) return
        if (mediaType === 'photo') {
          handlePhotoSelection(response.assets ?? [])
        } else {
          handleMixedSelection(response.assets)
        }

        setIsOpen(false)
      }
    ).catch(logError)
  }

  const selectImage = () => {
    // setAssets(assets?.concat(picture))
    launchCamera({ mediaType: 'photo' }, (response) => {
      if (!response.didCancel) {
        setAssets(assets?.concat(response.assets))
        setIsOpen(false)
      }
    })
  }

  const handleVideoSelection = (video: Asset) => {
    if (video?.uri) {
      //   const MAX_VIDEO_SIZE_BYTES = Config.MAX_VIDEO_SIZE_MB * 1024 * 1024
      //   if (video?.fileSize > MAX_VIDEO_SIZE_BYTES) {
      //     Toast.show({
      //       text1: t('common.video_too_large', { size: Config.MAX_VIDEO_SIZE_MB }),
      //       type: 'error',
      //       visibilityTime: 4000,
      //     })
      //   } else {
      setVideo(video)
      // }
    }
  }
  const selectCamera = () => {
    Alert.alert(t('alerts.video_title'), t('alerts.video_desc'), [
      {
        text: t('alerts.video_btn'),
        onPress: () => {
          launchCamera(
            {
              mediaType: 'video',
              durationLimit: 30,
              formatAsMp4: true,
              videoQuality: 'medium',
            },
            (response) => {
              if (!response.didCancel) {
                handleVideoSelection(response?.assets?.[0])
                setIsOpen(false)
              }
            }
          )
        },
      },
    ])
  }
  const onPublish = async () => {
    const result = await publishProductMutation({ id: productId })
    if (result) {
      backFromCamera ? setActiveStep(1) : setActiveStep(0)
      reset()
      PublishBottomSheetRef.current?.close()
      setAssets([])
      setTags([])
      setProductId('')
      navigation.navigate('ProductList')
      setVideo(undefined)
    } else {
      Toast.show({
        type: 'error',
        text1: 'Le produit n’a pas pu être publié',
        visibilityTime: 4000,
      })
    }
  }
  const handleDetail = () => {
    handleSubmit(onSubmit)()
  }

  const requestPermissions = async () => {
    try {
      if (Platform.OS === 'android') {
        // Gestion des permissions Android
        const permissions = [
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.CAMERA,
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        ]

        await PermissionsAndroid.requestMultiple(permissions)
      } else if (Platform.OS === 'ios') {
        // Gestion des permissions iOS
        await request(PERMISSIONS.IOS.CAMERA)
        await request(PERMISSIONS.IOS.MICROPHONE)
        await request(PERMISSIONS.IOS.PHOTO_LIBRARY)
        await request(PERMISSIONS.IOS.PHOTO_LIBRARY_ADD_ONLY)
      }
    } catch (err) {
      logError(err)
    }
  }

  const seller = userState.data?.seller

  const PAGE = 1
  const storeId = seller?.stores?.[0]?.id
  const { data: productsStore } = useGetProductForSellerQuery(
    { id: storeId, page: PAGE },
    { refetchOnMountOrArgChange: true }
  )
  useEffect(() => {
    requestPermissions()
    reset()
    setActiveStep(picture ? 1 : 0)

    if (!data) return

    initializeFormWithProduct(data.product)
    handleAssetsFromPicture(picture)
    handleAssetsFromProductPictures(data.product.pictures)
    if (data.product.tags) setTags(data.product.tags)
    if (data.product?.videos?.length > 0 && !data.product.videos[0]?.isProcessing) {
      setVideo(data.product.videos[0])
    }
  }, [picture])

  const initializeFormWithProduct = (product: any) => {
    reset()
    setProduct(product)
    setProductId(product.id)
    setValue('title', product.title)
    setValue('description', product.description)
    setValue('price', Math.floor(parseInt(product.price)).toString())
    setValue('discount', Math.floor(parseInt(product.discount)).toString())
    setValue('categoryCode', product.categoryCode)
    setValue('subCategoryCode', product.subCategoryCode)
    setValue('delivery', product.delivery?.toString() ?? '')
    setValue('withPersonalDelivery', product.deliveryMode === 'personal')
    if (product.receipt) {
      setValue('devisCondition', product.receipt)
    }
    if (product.deliveryOfferCompanies) {
      setValue(
        'deliveryCompanyIds',
        product.deliveryOfferCompanies.map((company: any) => company.deliveryCompanyId)
      )
    }
  }

  const handleAssetsFromPicture = (picture: string | null) => {
    if (picture) {
      setAssets((prevAssets) => [
        ...(prevAssets ?? []),
        {
          fileName: getFileName(picture),
          type: 'image/jpeg',
          uri: `file://${picture}`,
        },
      ])
    }
  }

  const handleAssetsFromProductPictures = (pictures: any[]) => {
    if (assets.length !== 0) return
    const newAssets = pictures.map((asset: any, index: number) => {
      if (asset?.type === TypeImage.PRIMARY_PICTURE) {
        setThumbIndex(index)
      }
      return {
        name: asset.name,
        type: asset.type,
        uri: `${Config.BASE_URL}/${asset.path}`,
        path: asset.path,
        id: asset.id,
      }
    })
    setAssets((prevAssets) => [...(prevAssets ?? []), ...newAssets])
  }

  const [deleteVideo, { isLoading: removeLoadingVideo }] = useRemoveVideoMutation()
  const removeVideo = async () => {
    if (video?.id && productId) {
      try {
        await deleteVideo(productId).unwrap()
        reset()
        Toast.show({
          type: 'success',
          text1: 'Réussite',
          text2: t('stream.video_deleted'),
          visibilityTime: 4000,
        })
      } catch (error) {
        logError(error)
        Toast.show({
          type: 'error',
          text1: t('common.error'),
          visibilityTime: 4000,
        })
      }
    }
    setVideo(undefined)
    RemoveVideoBottomSheetRef?.current?.close()
  }
  const handleOpenPublishModal = () => {
    if (isSeller?.status === 'validated' && product?.status !== 'active') {
      PublishBottomSheetRef.current?.snapToIndex(0)
      return
    }
    reset()
    setAssets([])
    setTags([])
    setProductId('')
    navigation.navigate('ProductList')
  }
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
  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      saveData && navigation?.setParams({ save: undefined })
    })
    return unsubscribe
  }, [navigation])
  useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', (e) => {
      if (activeStep > 0) {
        e.preventDefault()
        setActiveStep((prev) => prev - 1)
      }
    })
    return unsubscribe
  }, [navigation, activeStep])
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
  // useEffect(() => {
  //   const unsubscribe = navigation.addListener('beforeRemove', (e) => {
  //     if (activeStep === 0) {
  //       navigation?.goBack()
  //       return
  //     }
  //     e.preventDefault()
  //     setActiveStep((prev) => prev - 1)
  //   })

  //   return unsubscribe
  // }, [])
  useFocusEffect(
    useCallback(() => {
      if (!isEdit && !saveData) {
        setProductId(null)
        setProduct(null)
        setActiveStep(0)
        refetchCheckDelivery()
        reset()
        subcategoryDropdownRef.current?.reset()
        categoryDropdownRef.current?.reset()
        setVideo(null)
        setAssets([])
      }
    }, [saveData, isEdit])
  )
  return {
    bottomSheetRef,
    snapPoints,
    assets,
    thumbIndex,
    setThumbIndex,
    setIsOpen,
    isOpen,
    handleImages,
    selectCamera,
    selectImage,
    removeImage,
    activitiesData,
    categoryDropdownRef,
    subcategoryDropdownRef,
    deliveryDropdownRef,
    hasPersonalDelivery: CheckMeansDeliverydata?.deliveryPersonal as boolean,
    deliveryCompanies: CheckMeansDeliverydata?.deliverySellerCompanies,
    deleteDeliveryCompany,
    handleSubmit,
    reset,
    control,
    setValue,
    errors,
    onSubmit,
    loading,
    watch,
    tags,
    setTags,
    t,
    handleDetail,
    createProductIsLoading,
    activeStep,
    product,
    setActiveStep,
    productId,
    updateProductIsLoading,
    publishProductMutation,
    onPublish,
    publishProductLoading,
    PublishBottomSheetRef,
    categories,
    isSeller,
    selectGallery,
    video,
    removeVideo,
    removeLoadingVideo,
    RemoveVideoBottomSheetRef,
    totalProducts: productsStore?.totalCount ?? 0,
    sellerStatus: isSeller?.status,
    handleOpenPublishModal,
    resetField,
    offerLimit,
    handleColoseModal,
    backAction,
  }
}

export default useOffreWizard
