import { useEffect, useMemo, useRef, useState } from 'react'
import { NavigationProp } from '@react-navigation/native'
import { SellerStackParamList } from '@Types/global.types'
import { DeliveryItem, PersonalDelivery } from '@Types/delivery.types'
import { personalDeliverySchema } from '@utils/validation'
import { useGetAllWilayasQuery } from '@services/redux/features/cities/citiesApi'
import {
  useGetPersonalDeliveryBySellerIdQuery,
  useCreatePersonalDeliveryMutation,
  useUpdateCreatePersonalDeliveryBySellerIdMutation,
  useDeletePersonalDeliveryMutation,
  useDeletePersonalDeliveryBySellerIdMutation,
  useToggleActivatedPersonalDeliveryMutation,
} from '@services/redux/features/PersonalDelivery/PersonalDeliveryApi'
import { useFieldArray, useForm } from 'react-hook-form'
import SelectDropdown from 'react-native-select-dropdown'
import { yupResolver } from '@hookform/resolvers/yup'
import Toast from 'react-native-toast-message'
import { useSelector } from 'react-redux'
import { RootState } from '@services/redux/store'
import BottomSheet from '@gorhom/bottom-sheet'
import { useConfirmDialog } from '@components/ConfirmationDialog'
import { logError } from '@utils/firebase'
import { exit } from '@utils/general'

interface DeliveryPersonalMutationScreenProps {
  navigation: NavigationProp<SellerStackParamList, 'DeliveryPersonalMutation'>
  deliveryId?: string
}

export default function useDeliveryPersonalMutationScreenPresenter({
  navigation,
  deliveryId,
}: DeliveryPersonalMutationScreenProps) {
  const wilayaDropdownRef = useRef<SelectDropdown>(null)
  const bottomSheetRef = useRef<BottomSheet>(null)
  const toggleBottomSheetRef = useRef<BottomSheet>(null)
  const snapPointDelete = useMemo(() => ['45%'], [])
  const { openDialog, closeDialog } = useConfirmDialog({ bottomSheetRef })
  const { openDialog: openToggleDialog, closeDialog: closeToggleDialog } = useConfirmDialog({
    bottomSheetRef: toggleBottomSheetRef,
  })
  const { data: userData } = useSelector((state: RootState) => state.user)
  const { seller } = userData
  const [isActive, setIsActive] = useState<boolean>(true)
  const [wilayaIdsState, setWilayaIdsState] = useState<string[] | undefined>(undefined)
  const [existingDeliveriesState, setExistingDeliveriesState] = useState<
    DeliveryItem[] | undefined
  >(undefined)

  const {
    data: wilayasData,
    isLoading: wilayasIsLoading,
    isSuccess: wilayasIsSuccess,
  } = useGetAllWilayasQuery({})

  const [deletePersonalOneRowDeliveryByIdMutation] = useDeletePersonalDeliveryMutation()

  const [deletePersonalDeliveryMutation] = useDeletePersonalDeliveryBySellerIdMutation()

  const [toggleActivatedPersonalDelivery] = useToggleActivatedPersonalDeliveryMutation()

  const {
    setValue,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors, isValid, isDirty },
  } = useForm({
    resolver: yupResolver(personalDeliverySchema()),
    mode: 'all',
    defaultValues: {
      wilayaIds: wilayaIdsState || undefined,
      deliveries: existingDeliveriesState || undefined,
    },
  })

  const {
    data: existingPersonalDelivery,
    refetch: refetchPersonalDelivery,
    isLoading,
    isFetching,
  } = useGetPersonalDeliveryBySellerIdQuery({ sellerId: seller?.id as string })
  const [
    createPersonalDeliveryMutation,
    { isLoading: createPersonalDeliveryIsLoading, error: createPersonalDeliveryError },
  ] = useCreatePersonalDeliveryMutation()
  const [
    updatePersonalDeliveryMutation,
    { isLoading: updatePersonalDeliveryIsLoading, error: updatePersonalDeliveryError },
  ] = useUpdateCreatePersonalDeliveryBySellerIdMutation()

  useEffect(() => {
    if (deliveryId && existingPersonalDelivery) {
      let wilayaIds = [] as any[]
      const deliveries = existingPersonalDelivery.map((item) => {
        wilayaIds.push(item.wilayaId)
        return {
          id: item.id,
          personalId: item.id,
          wilayaId: item.wilayaId,
          price: +item.price,
          deliveryTime: item.deliveryTime,
        }
      })

      setIsActive(existingPersonalDelivery?.[0]?.isActive)
      setExistingDeliveriesState(deliveries)
      setWilayaIdsState(wilayaIds)
      reset({ wilayaIds })
      deliveriesFieldArray.replace(deliveries)
    }
  }, [existingPersonalDelivery])

  const deliveriesFieldArray = useFieldArray({
    control,
    name: 'deliveries',
  })

  let PersonalDeliveryMutation: any
  let loadingMutation: any

  if (!deliveryId) {
    PersonalDeliveryMutation = createPersonalDeliveryMutation
    loadingMutation = createPersonalDeliveryIsLoading
  } else {
    PersonalDeliveryMutation = updatePersonalDeliveryMutation
    loadingMutation = updatePersonalDeliveryIsLoading
  }

  const onSubmit = async (values: PersonalDelivery) => {
    try {
      const res = await PersonalDeliveryMutation({
        sellerId: seller?.id,
        data: values.deliveries,
      }).unwrap()
      if (res) {
        Toast.show({
          type: 'success',
          text1: `${deliveryId ? 'les modifications ont été sauvegarder avec succès!' : 'la création a été effectuer avec succès!'}`,
          visibilityTime: 4000,
        })
        exit(navigation)
      }
    } catch (error) {
      if (createPersonalDeliveryError) {
        Toast.show({
          type: 'error',
          text1: `une erreur est survenue lors de la création de société de livraison`,
          visibilityTime: 4000,
        })
        logError(createPersonalDeliveryError)
      }
      if (updatePersonalDeliveryError) {
        Toast.show({
          type: 'error',
          text1: `une erreur est survenue lors de la modification`,
          visibilityTime: 4000,
        })
        logError(updatePersonalDeliveryError)
      }
      logError(error)
    }
  }

  const submit = () => {
    handleSubmit(onSubmit)()
  }

  const deleteOneRow = async (id: string) => {
    try {
      const res = await deletePersonalOneRowDeliveryByIdMutation({ id }).unwrap()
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

  const onDelete = async () => {
    try {
      const res = await deletePersonalDeliveryMutation({
        sellerId: seller?.id as string,
      }).unwrap()
      if (res) {
        Toast.show({
          type: 'success',
          text1: `votre livraison a été supprimer avec succès!`,
          visibilityTime: 4000,
        })
        exit(navigation)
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

  const onToggleActived = async () => {
    try {
      setIsActive((prev) => !prev)
      const res = await toggleActivatedPersonalDelivery({
        sellerId: seller?.id as string,
        active: !isActive,
      }).unwrap()
      if (res) {
        Toast.show({
          type: 'success',
          text1: `ma livraison a été ${isActive ? 'désactiver' : 'activer'} avec succès!`,
          visibilityTime: 4000,
        })
      }
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: `une erreur est survenue`,
        visibilityTime: 4000,
      })
      logError(err)
    }
  }

  return {
    isLoading,
    isFetching,
    wilayasData,
    selectedWilayas: watch('wilayaIds'),
    wilayasIsLoading,
    wilayasIsSuccess,
    deliveriesFieldArray,
    setValue,
    control,
    errors,
    isValid,
    isDirty,
    wilayaDropdownRef,
    bottomSheetRef,
    toggleBottomSheetRef,
    snapPointDelete,
    loadingMutation,
    onSubmit: submit,
    onDelete,
    deleteOneRow,
    isActive,
    onToggleActived,
    openToggleDialog,
    closeToggleDialog,
    openDialog,
    closeDialog,
  }
}
