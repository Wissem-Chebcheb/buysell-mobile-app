import ContactItem from './components/ContactItem'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { View } from 'react-native'
import { contacts } from './data'
import styles from './style'
import BottomSheet from '@gorhom/bottom-sheet'
import { useMemo, useRef } from 'react'
import ContactBottomSheet from './components/ContactBottomSheet/ContactBottomSheet'
import { t } from 'i18next'
import { useAppSelector } from '@services/redux/hooks'

const ContactScreen: React.FC = () => {
  const contactBottomSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['60%'], [])
  return (
    <View style={styles.mainContainer}>
      <Body.B16 text={t('contact.contact')} fontWeight={'Bold'} color={colors.goodBlack} />
      <View style={styles.gap30}>
        <View style={styles.gap15}>
          {contacts.map((contact, index) => (
            <ContactItem
              key={index}
              icon={contact.icon}
              value={contact.value}
              onPress={contact.onPress}
            />
          ))}
        </View>
        {/* <View style={styles.fastContactContainer}>
          <Body.B16
            text={t('contact.fast_contact')}
            color={colors.goodBlack}
            fontWeight={'Bold'}
          />
          <Body.B16 text={t('contact.contact_message')} color={colors.black} />
          {loggedin && (
            <AppButton
              icon={<MessageSquareText size={24} color={colors.primary} />}
              onPress={() => contactBottomSheetRef.current?.snapToIndex(0)}
              text={t('contact.send_message')}
              style={styles.button}
              textStyle={styles.buttonText}
            />
          )}
        </View> */}
      </View>
      <ContactBottomSheet bottomSheetRef={contactBottomSheetRef} snapPoints={snapPoints} />
    </View>
  )
}

export default ContactScreen
