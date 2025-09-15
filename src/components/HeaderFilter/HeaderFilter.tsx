/* eslint-disable react/prop-types */
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { t } from 'i18next'
import { View } from 'react-native'

const HeaderFilter = ({ trier }: { trier?: boolean }) => (
  <View style={{ gap: 10 }}>
    <View style={{ gap: 20 }}>
      <Body.B16
        text={!trier ? t('seller_offers.filter') : t('seller_offers.sort')}
        fontWeight={'Bold'}
        textAlign="center"
      />
    </View>
    <View style={{ width: '100%', height: 1, backgroundColor: colors.tagBorders }} />
  </View>
)

export default HeaderFilter
