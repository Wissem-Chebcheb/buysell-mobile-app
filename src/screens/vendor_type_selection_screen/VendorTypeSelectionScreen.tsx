import { View, ScrollView } from 'react-native'
import styles from './style/index'
import ViewHeading from '@components/view_heading'
import { t } from 'i18next'
import CardOption from '@components/card_option'
import EntrepriseLogo from '@toSvg/entreprise_logo.svg'
import ArtisanLogo from '@toSvg/artisan_logo.svg'
import CommercantLogo from '@toSvg/ecommerce_logo.svg'
import AutoEntrepreneurLogo from '@toSvg/auto_enter_logo.svg'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { LoginStackParamList } from '@navigation/LoginNav/LoginNavigator'
import useVendorTypeSelectionScreenPresenter from './VendorTypeSelectionScreen.presenter'
import { SellerTypeEnum } from '@Types/supplier.types'
import AuthCard from '@components/AuthCard/AuthCard'
import { useAppDispatch } from '@services/redux/hooks'
import { setChooseProfile } from '@services/redux/features/redirect/redirectApi'

export type OtpScreenNavigationProp = NativeStackNavigationProp<
  LoginStackParamList,
  'vendorTypeSelection'
>

interface VendorTypeSelectionScreenProps {
  navigation: any
  route: any
}
export default function VendorTypeSelectionScreen({
  route,
  navigation,
}: Readonly<VendorTypeSelectionScreenProps>) {
  const { loggedin } = useVendorTypeSelectionScreenPresenter({ navigation })
  const fromWithinProfile = route?.params?.fromWithinProfile
  const certify = route?.params?.certify
  if (!loggedin) {
    return <AuthCard navigation={navigation} />
  }
  const dispatch = useAppDispatch()
  return (
    <ScrollView contentContainerStyle={styles.ProfileChoiceScreen}>
      <ViewHeading text={t('profile.choose_type')} />
      <View style={styles.cardsContainer}>
        <CardOption
          Logo={<EntrepriseLogo width={90} height={90} />}
          title={t('common.Enterprise')}
          description={t('common.Enterprise_description')}
          onPress={() => {
            dispatch(setChooseProfile(true))
            navigation.navigate('SellerRegistration', {
              type: SellerTypeEnum.ENTERPRISE,
              fromWithinProfile: fromWithinProfile,
              certify,
            })
          }}
        />
        <CardOption
          Logo={<ArtisanLogo width={90} height={90} />}
          title={t('common.Artisan')}
          description={t('common.Artisan_description')}
          onPress={() => {
            dispatch(setChooseProfile(true))
            navigation.navigate('SellerRegistration', {
              type: SellerTypeEnum.ARTISAN,
              fromWithinProfile: fromWithinProfile,
              certify,
            })
          }}
        />
        {!certify && (
          <CardOption
            Logo={<CommercantLogo width={90} height={90} />}
            title={t('common.particular')}
            description={t('common.particular_description')}
            onPress={() => {
              dispatch(setChooseProfile(true))

              navigation.navigate('particular', {
                type: SellerTypeEnum.PARTICULAR,
                fromWithinProfile: fromWithinProfile,
              })
            }}
          />
        )}
        <CardOption
          Logo={<AutoEntrepreneurLogo width={90} height={90} />}
          title={t('common.Auto-entrepreneur')}
          description={t('common.Auto-entrepreneur_description')}
          onPress={() => {
            dispatch(setChooseProfile(true))

            navigation.navigate('SellerRegistration', {
              type: SellerTypeEnum.AUTO_ENTREPRENEUR,
              fromWithinProfile: fromWithinProfile,
              certify,
            })
          }}
        />
      </View>
    </ScrollView>
  )
}
