/* eslint-disable @typescript-eslint/no-explicit-any */
import { errorCodes } from '@react-native-documents/picker'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useAppSelector } from '@services/redux/hooks'
import {
  useDeleteDocumentMutation,
  useGetSellerDocumentsQuery,
} from '@services/redux/features/document/documentApi'
import { DocumentListEntity } from '@Types/document.types.ts'
import crashlytics from '@react-native-firebase/crashlytics'
import { SellerTypeEnum } from '@Types/supplier.types'
import BottomSheet from '@gorhom/bottom-sheet'
import Toast from 'react-native-toast-message'
interface SellerFiscalesRegistrationProps {
  navigation: any
  type?: SellerTypeEnum
  fromWithinProfile?: boolean
  sellerChosenFiscale?: boolean
}
export default function useSellerFiscalesRegistrationPresenter({
  type,
}: SellerFiscalesRegistrationProps) {
  const snapPoints = useMemo(() => ['40%'], [])
  const confirmBottomSheetRef = useRef<BottomSheet>(null)
  const [deletedDocumentIdState, setDeletedDocumentIdState] = useState<string>('')

  const seller = useAppSelector((state) => state.user?.data?.seller)
  const validationStatus = seller?.status
  if (seller?.type) {
    type = seller.type as SellerTypeEnum
  }
  let isEnterprise
  if (type) {
    isEnterprise = type === SellerTypeEnum.ENTERPRISE
  } else {
    isEnterprise = seller?.type
  }

  let allowedToEdit = true
  if (
    validationStatus &&
    validationStatus !== 'pending' &&
    validationStatus !== 'rejected' &&
    validationStatus !== 'without_document'
  ) {
    allowedToEdit = false
  }

  const {
    data: sellerDocumentsData,
    isLoading: sellerDocumentsIsLoading,
    refetch: refetchSellerDocuments,
  } = useGetSellerDocumentsQuery({}, { skip: !seller?.id, refetchOnMountOrArgChange: true })

  const [deleteDocumentMutation, { isLoading: deleteDocumentIsLoading }] =
    useDeleteDocumentMutation()

  crashlytics().log('Entering Enterprise Fiscal Registration screen')

  const handleError = (err: unknown) => {
    if (errorCodes.OPERATION_CANCELED === err?.code) {
      Toast.show({
        type: 'error',
        text1: 'Annulée',
        visibilityTime: 4000,
      })
    } else if (errorCodes.IN_PROGRESS === err?.code) {
      Toast.show({
        type: 'error',
        text1: 'Plusieurs sélecteurs ont été ouverts, seul le dernier sera pris en compte',
        visibilityTime: 4000,
      })
    } else {
      throw err
    }
  }

  const [documentList, setDocumentList] = useState<DocumentListEntity[]>([])
  useEffect(() => {
    if (sellerDocumentsData) {
      const documents: DocumentListEntity[] = sellerDocumentsData.map((doc: any) => ({
        id: doc.id,
        name: doc.name.substring(0, doc.name.indexOf('.')),
        type: doc.mimeType,
        path: doc.path,
      }))
      setDocumentList(documents)
    }
  }, [sellerDocumentsData])

  const [open, setOpen] = useState(false)

  return {
    deletedDocumentIdState,
    setDeletedDocumentIdState,
    snapPoints,
    confirmBottomSheetRef,
    refetchSellerDocuments,
    deleteDocumentMutation,
    handleError,
    open,
    setOpen,
    isEnterprise,
    allowedToEdit,
    documentList,
    sellerDocumentsIsLoading,
    deleteDocumentIsLoading,
  }
}
