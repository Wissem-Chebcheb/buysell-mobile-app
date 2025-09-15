import PrimaryButton from '@components/basic/buttons/primary_button'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { hp, wp } from '@utils/constants'
import { t } from 'i18next'
import { MapPinned } from 'lucide-react-native'
import React from 'react'
import { StyleSheet, View } from 'react-native'

const EmptyAddress = ({ navigation }: { navigation: NavigationProp<ParamListBase> }) => {
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'column',
          gap: 10,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <MapPinned size={32} color={colors.mainColor} />
        <View style={{ justifyContent: 'center', gap: 10, width: wp(70) }}>
          <Body.B12 textAlign="center" text={t('addressScreen.note')} />
          <PrimaryButton
            style={{
              flexDirection: 'row-reverse',
              borderColor: colors.mainColor,
              borderWidth: 1,
              backgroundColor: 'white',
            }}
            onPress={() => navigation.navigate('AddressMutationScreen')}
            textStyle={{ fontSize: 14, color: colors.mainColor }}
            text={t('addressScreen.btn')}
          />
        </View>
      </View>
    </View>
  )
}
export default EmptyAddress
const styles = StyleSheet.create({
  container: {
    height: hp(50),
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
