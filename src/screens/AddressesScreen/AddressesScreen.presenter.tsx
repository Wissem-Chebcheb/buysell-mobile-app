import BottomSheet from '@gorhom/bottom-sheet'
import {
  useDeleteAddressMutation,
  useGetAllAddressesQuery,
  useUpdateDefaultAddressMutation,
} from '@services/redux/features/address/addressApi'
import { RootState } from '@services/redux/store'
import { useState, useMemo, useRef } from 'react'
import { useSelector } from 'react-redux'

export default function AddressesScreenPresenter() {
  const {
    data: addressesData,
    isLoading: addressesLoading,
    refetch: refetchAddresses,
  } = useGetAllAddressesQuery({})
  const { loggedin } = useSelector((state: RootState) => state.auth)
  const [deleteAddressMutation, { isLoading: deleteAddressIsLoading }] =
    useDeleteAddressMutation()
  const [updateDefaultAddress] = useUpdateDefaultAddressMutation()
  const [deleteAddressId, setDeleteAddressId] = useState<string>('')
  const snapPoints = useMemo(() => ['45%'], [])
  const confirmBottomSheetRef = useRef<BottomSheet>(null)

  const handleSelect = async (id: string) => {
    await updateDefaultAddress({ id })
      .unwrap()
      .then((resp) => {
        refetchAddresses()
      })
  }

  return {
    refetchAddresses,
    deleteAddressId,
    setDeleteAddressId,
    deleteAddressMutation,
    deleteAddressIsLoading,
    snapPoints,
    confirmBottomSheetRef,
    addressDataState: addressesData,
    addressesLoading,
    loggedin,
    handleSelect,
  }
}
