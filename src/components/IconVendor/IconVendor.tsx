import { SellerTypeEnum } from '@Types/supplier.types'
import React from 'react'
import { Building, Store, HardHat, CircleUserRound } from 'lucide-react-native'
import colors from '@config/colors'

const IconVendor = ({ type }: { type: SellerTypeEnum }) => {
  switch (type) {
    case SellerTypeEnum.ENTERPRISE:
      return <Building color={colors.dividerColor} size={16} />
    case SellerTypeEnum.ARTISAN:
      return <Store color={colors.dividerColor} size={16} />
    case SellerTypeEnum.AUTO_ENTREPRENEUR:
      return <HardHat color={colors.dividerColor} size={16} />
    default:
      return <CircleUserRound color={colors.dividerColor} size={16} />
  }
}

export default IconVendor
