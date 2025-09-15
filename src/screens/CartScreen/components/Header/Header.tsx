/* eslint-disable @typescript-eslint/no-explicit-any */
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { ArrowLeft } from 'lucide-react-native'
import { TouchableOpacity, View } from 'react-native'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { exit } from '@utils/general'

const Header = ({
  navigation,
  t,
  open,
  styles,
  toggleDrawer,
}: {
  navigation: NavigationProp<ParamListBase>
  t: (key: string) => string
  styles: any
  open: boolean
  toggleDrawer: (value: boolean) => void
}) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.p10}
        onPress={() => (open ? toggleDrawer(true) : exit(navigation))}
      >
        <ArrowLeft size={24} color={colors.drak} />
      </TouchableOpacity>
      <Body.B16 text={t('cart.make_order')} color={colors.drak} fontWeight={'Bold'} />
      <View style={styles.p10} />
    </View>
  )
}

export default Header
