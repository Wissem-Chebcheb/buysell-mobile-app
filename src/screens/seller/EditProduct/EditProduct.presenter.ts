/* eslint-disable @typescript-eslint/no-explicit-any */

import { useGetSellerProductByIdQuery } from '@services/redux/features/product/productApi'

export default function useEditProductPresenter({ route }: { route: any }) {
  const { id, backFromCamera, picture } = route.params

  const { data, isLoading } = useGetSellerProductByIdQuery(
    { id: id }
    // { refetchOnMountOrArgChange: true }
  )
  return {
    data,
    isLoading,
    backFromCamera,
    picture,
  }
}
