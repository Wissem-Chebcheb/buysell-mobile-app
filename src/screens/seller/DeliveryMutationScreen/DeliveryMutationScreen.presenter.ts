import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavigationProp } from '@react-navigation/native'
import { SellerStackParamList } from '@Types/global.types'
import { CommunesRes, WilayasRes } from '@Types/wilaya.types'
import {
  DeliveryCompany,
  SellerDeliveryCompany,
  SellerDeliveryCompanyInput,
} from '@Types/delivery.types'
import { sellerDeliveryCompanySchema } from '@utils/validation'
import {
  useGetAllWilayasQuery,
  useGetCommunesByWilayaQuery,
} from '@services/redux/features/cities/citiesApi'
import { useGetAllCompaniesQuery } from '@services/redux/features/deliveryCompany/companyApi'
import {
  useGetSellerDeliveryCompanyByIdQuery,
  useCreateSellerDeliveryCompanyMutation,
  useUpdateSellerDeliveryCompanyMutation,
  useDeleteSellerDeliveryCompanyMutation,
  useToggleActivatedDeliveryCompanyMutation,
} from '@services/redux/features/sellerDeliveryCompany/sellerDeliveryCompanyApi'
import { useForm } from 'react-hook-form'
import SelectDropdown from 'react-native-select-dropdown'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import Toast from 'react-native-toast-message'
import { useConfirmDialog } from '@components/ConfirmationDialog'
import { useSelector } from 'react-redux'
import { RootState } from '@services/redux/store'
import BottomSheet from '@gorhom/bottom-sheet'
import { logError } from '@utils/firebase'
import { exit } from '@utils/general'

interface DeliveryMutationScreenProps {
  deliveryId?: string
  navigation: NavigationProp<SellerStackParamList, 'DeliveryMutation'>
}

export default function useDeliveryMutationScreenPresenter({
  navigation,
  deliveryId,
}: DeliveryMutationScreenProps) {
  const companyDropdownRef = useRef<SelectDropdown>(null)
  const wilayaDropdownRef = useRef<SelectDropdown>(null)
  const communeDropdownRef = useRef<SelectDropdown>(null)
  const bottomSheetRef = useRef<BottomSheet>(null)
  const toggleBottomSheetRef = useRef<BottomSheet>(null)
  const { openDialog, closeDialog } = useConfirmDialog({ bottomSheetRef })
  const { openDialog: openToggleDialog, closeDialog: closeToggleDialog } = useConfirmDialog({
    bottomSheetRef: toggleBottomSheetRef,
  })
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [isActive, setIsActive] = useState<boolean>(false)
  const [schema, setSchema] = useState(sellerDeliveryCompanySchema())
  const [dto, setDto] = useState([])

  const { data: userData } = useSelector((state: RootState) => state.user)
  const { seller } = userData
  const [existingSellerDeliveryState, setExistingSellerDeliveryState] = useState<
    SellerDeliveryCompany | undefined
  >(undefined)
  const generateSellerDeliveryCompanySchema = (createSellerDeliveryCompanyDto: string[]) => {
    const schemaFields = sellerDeliveryCompanySchema().fields

    const selectedFields = {
      deliveryCompanyId: schemaFields.deliveryCompanyId,
      wilayaId: schemaFields.wilayaId,
      communeId: schemaFields.communeId,
      label: schemaFields.label,
      ...Object.fromEntries(
        createSellerDeliveryCompanyDto
          .filter((field) => schemaFields[field]) // On ne prend que les champs valides
          .map((field) => [field, schemaFields[field]]) // On les reconstruit sous forme d'objet
      ),
    }

    return yup.object().shape(selectedFields)
  }

  const {
    data: companiesData,
    isLoading: companiesIsLoading,
    isSuccess: companiesIsSuccess,
  } = useGetAllCompaniesQuery({})

  const [deleteSellerDeliveryMutation] = useDeleteSellerDeliveryCompanyMutation()

  const [toggleActivatedDeliveryCompany] = useToggleActivatedDeliveryCompanyMutation()

  const {
    setValue,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors, isValid, isDirty },
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'all',
    defaultValues: {
      deliveryCompanyId: existingSellerDeliveryState?.deliveryCompanyId || undefined,
      wilayaId: existingSellerDeliveryState?.wilayaId || undefined,
      communeId: existingSellerDeliveryState?.communeId || undefined,
      label: existingSellerDeliveryState?.label || undefined,
      accessToken: existingSellerDeliveryState?.accessToken || undefined,
      accessKey: existingSellerDeliveryState?.accessKey || undefined,
      username: existingSellerDeliveryState?.username || undefined,
      password: existingSellerDeliveryState?.password || undefined,
    },
  })
  const selectedCompany = watch('deliveryCompanyId')
  const selectedWilaya = watch('wilayaId')
  const selectedCommune = watch('communeId')

  const { data: wilayasData, isLoading: wilayasIsLoading } = useGetAllWilayasQuery<{
    data: WilayasRes[]
    isLoading: boolean
  }>({}, { skip: !selectedCompany })

  const { data: communesData, isLoading: communesIsLoading } = useGetCommunesByWilayaQuery<{
    data: CommunesRes[]
    isLoading: boolean
  }>({ id: selectedWilaya }, { skip: !selectedWilaya })

  useEffect(() => {
    if (selectedCompany && companiesData) {
      const newDto = companiesData.find(
        (company: DeliveryCompany) => company.id === selectedCompany
      )?.createSellerDeliveryCompanyDto

      if (newDto) {
        setDto(newDto)

        const newSchema = generateSellerDeliveryCompanySchema(newDto)
        setSchema(newSchema)

        //  Reconfigurer le formulaire avec le nouveau schema
        reset(
          { ...existingSellerDeliveryState, deliveryCompanyId: selectedCompany },
          { resolver: yupResolver(newSchema) }
        )
      }
    }
  }, [selectedCompany])

  const {
    data: existingSellerDeliveryCompany,
    refetch: refetchSellerDelivery,
    isLoading,
    isFetching,
  } = useGetSellerDeliveryCompanyByIdQuery<{
    data: SellerDeliveryCompany
    isLoading: boolean
    isFetching: boolean
  }>({ id: deliveryId as string }, { skip: !deliveryId })
  const [
    createSellerDeliveryMutation,
    { isLoading: createSellerDeliveryIsLoading, error: createSellerDeliveryError },
  ] = useCreateSellerDeliveryCompanyMutation()
  const [
    updateSellerDeliveryMutation,
    { isLoading: updateSellerDeliveryIsLoading, error: updateSellerDeliveryError },
  ] = useUpdateSellerDeliveryCompanyMutation()

  let DeliveryMutation: any
  let loadingMutation: any

  useEffect(() => {
    if (existingSellerDeliveryCompany) {
      setExistingSellerDeliveryState(existingSellerDeliveryCompany)
      setIsActive(existingSellerDeliveryCompany?.isActive)
      reset(existingSellerDeliveryCompany)
    }
  }, [existingSellerDeliveryCompany?.id])

  if (!existingSellerDeliveryState) {
    DeliveryMutation = createSellerDeliveryMutation
    loadingMutation = createSellerDeliveryIsLoading
  } else {
    DeliveryMutation = updateSellerDeliveryMutation
    loadingMutation = updateSellerDeliveryIsLoading
  }

  const onSubmit = async (values: SellerDeliveryCompanyInput) => {
    try {
      const res = await DeliveryMutation({
        id: existingSellerDeliveryState?.id ?? undefined,
        data: {
          sellerId: seller?.id as string,
          deliveryCompanyId: values.deliveryCompanyId,
          wilayaId: values.wilayaId,
          communeId: values.communeId,
          label: values.label || '',
          accessToken: values.accessToken,
          accessKey: values.accessKey,
          username: values.username,
          password: values.password,
        },
      }).unwrap()
      if (res) {
        Toast.show({
          type: 'success',
          text1: `${deliveryId ? 'les modifications ont été sauvegarder avec succès!' : 'la société de livraison a été crée avec succès!'}`,
          visibilityTime: 4000,
        })
        exit(navigation)
      }
    } catch (error) {
      logError(error)
      if (createSellerDeliveryError) {
        Toast.show({
          type: 'error',
          text1: `une erreur est survenue lors de la création de société de livraison`,
          visibilityTime: 4000,
        })
      }
      if (updateSellerDeliveryError) {
        Toast.show({
          type: 'error',
          text1: `une erreur est survenue lors de la modification`,
          visibilityTime: 4000,
        })
      }
    }
  }

  const submit = () => {
    handleSubmit(onSubmit)()
  }

  const onToggleActived = async () => {
    try {
      setIsActive((prev) => !prev)
      const res = await toggleActivatedDeliveryCompany({
        id: deliveryId as string,
        active: !isActive,
      }).unwrap()
      if (res) {
        Toast.show({
          type: 'success',
          text1: `la société de livraison a été ${isActive ? 'désactiver' : 'activer'} avec succès!`,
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

  const onDelete = async () => {
    try {
      const res = await deleteSellerDeliveryMutation({ id: deliveryId as string }).unwrap()
      if (res) {
        Toast.show({
          type: 'success',
          text1: `la société de livraison a été supprimer avec succès!`,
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

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev)
  }

  useLayoutEffect(() => {
    if (deliveryId && existingSellerDeliveryState) {
      navigation.setOptions({
        title: companiesData?.find(
          (item: DeliveryCompany) => item.id === existingSellerDeliveryState.deliveryCompanyId
        )?.designation,
      })
    }
  }, [existingSellerDeliveryState])

  return {
    isLoading,
    isFetching,
    companiesData,
    wilayasData,
    communesData,
    selectedWilaya,
    selectedCommune,
    sellerDto: dto,
    selectedCompany,
    companiesIsLoading,
    companiesIsSuccess,
    setValue,
    control,
    errors,
    isValid,
    isDirty,
    companyDropdownRef,
    wilayaDropdownRef,
    communeDropdownRef,
    bottomSheetRef,
    toggleBottomSheetRef,
    loadingMutation,
    onSubmit: submit,
    onDelete,
    showPassword,
    toggleShowPassword,
    isActive,
    pricing: existingSellerDeliveryCompany?.pricing,
    sellerId: seller?.id as string,
    onToggleActived,
    openDialog,
    closeDialog,
    openToggleDialog,
    closeToggleDialog,
  }
}
