import Body from '@components/Text/Body'
import AppButton from '@components/basic/buttons/app_button'
import colors from '@config/colors'
import { NavigationProp } from '@react-navigation/native'
import { t } from 'i18next'
import React from 'react'
import { View } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

interface WithoutDocBannerProps {
  readonly navigation: NavigationProp<any>
  message: string
  status: string
}

const WithoutDocBanner: React.FC<WithoutDocBannerProps> = ({
  navigation,
  message,
  status,
}) => {
  return (
    <View>
      <LinearGradient
        colors={['#FFBF00', '#FFFFFF']} // Amber to white gradient
        start={{ x: 0, y: 0 }} // Start from the left
        end={{ x: 1.5, y: 0 }} // End at the right
        style={{
          paddingVertical: 20,
          paddingHorizontal: 20,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Body.B14
          text={message}
          style={{ width: status === 'without_document' ? '60%' : '100%' }}
        />
        {status === 'without_document' && (
          <AppButton
            text={t('common.complete')}
            style={{ backgroundColor: colors.white, padding: 10, borderRadius: 59 }}
            textStyle={{ color: colors.drak, fontWeight: 'bold', fontSize: 16 }}
            onPress={() => navigation.navigate('SellerRegistration', { chosenFiscale: true })}
          />
        )}
      </LinearGradient>
    </View>
  )
}

export default WithoutDocBanner
