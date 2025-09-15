import { Platform, View } from 'react-native'
import styles from './style'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import colors from '@config/colors'
import AppText from '@components/basic/app_text'
import PrimaryButton from '@components/basic/buttons/primary_button'
import { AUTH_CARD_TEXT } from '@utils/constants'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
const UserIcon = () => (
  <View style={styles.iconcontent}>
    {Platform.OS === 'android' ? (
      <FontAwesome5 name="user-shield" color={colors.mainColor} size={38} />
    ) : (
      <MaterialCommunityIcons name="account-lock" color={colors.mainColor} size={48} />
    )}
  </View>
)
const AuthCard = ({ navigation }: { navigation: NavigationProp<ParamListBase> }) => {
  return (
    <View style={styles.cardContainer}>
      <UserIcon />
      <AppText
        textAlign="center"
        text={AUTH_CARD_TEXT.header}
        style={{ fontWeight: '700' }}
        fontSize={16}
      />
      <AppText
        textAlign="center"
        text={AUTH_CARD_TEXT.description}
        style={{ fontWeight: '400' }}
        fontSize={14}
      />
      <PrimaryButton
        onPress={() => navigation.navigate('Welcome')}
        textStyle={{ fontSize: 16 }}
        text={AUTH_CARD_TEXT.button}
      />
    </View>
  )
}

export default AuthCard
