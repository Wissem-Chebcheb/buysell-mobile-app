import { Dimensions } from 'react-native'
import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen'

export const AUTH_CARD_TEXT = {
  header: ' 🚪 Connectez-vous pour continue',
  description:
    "Si vous n'êtes pas enregistré, faites le via votre email ou numéro de téléphone",
  button: 'Accéder au compte',
}
export const DimWidth = Dimensions.get('screen').width
export const DimHeight = Dimensions.get('screen').height

export enum WidthCellCustomerTable {
  CLIENT = '35%',
  ACHAT = '30%',
}
export enum SellerType {
  PARTICULAR = 'particular',
}
export const sellerTransactions = ['validated', 'without_document']

export const hp = heightPercentageToDP
export const wp = widthPercentageToDP

export const STATUS_COMPLETED = ['reviewed', 'delivered', 'completed']

export const streamingOrderByKeys = [
  'createdAt',
  'totalFavorites',
  'totalLikes',
  'totalShares',
  'commentCount',
]
