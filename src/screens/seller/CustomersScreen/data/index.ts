import { SortCustomer } from '@Types/global.types'
import { t } from 'i18next'

export const ListRadios = (): SortCustomer[] => [
  {
    label: t('common.total_of_soldASC'),
    orderBy: 'totalSpent',
    order: 'ASC',
    value: 'total_of_soldASC',
  },
  {
    label: t('common.total_of_soldDESC'),
    orderBy: 'totalSpent',
    order: 'DESC',
    value: 'total_of_soldDESC',
  },
  {
    label: t('common.number_soldASC'),
    orderBy: 'numberOfPurchaseItem',
    order: 'ASC',
    value: 'number_soldASC',
  },
  {
    label: t('common.number_soldDESC'),
    orderBy: 'numberOfPurchaseItem',
    order: 'DESC',
    value: 'number_soldDESC',
  },
  {
    label: t('common.last_purchaseASC'),
    orderBy: 'lastDatePurchase',
    order: 'ASC',
    value: 'last_purchaseASC',
  },
  {
    label: t('common.last_purchaseDESC'),
    orderBy: 'lastDatePurchase',
    order: 'DESC',
    value: 'last_purchaseDESC',
  },
]
