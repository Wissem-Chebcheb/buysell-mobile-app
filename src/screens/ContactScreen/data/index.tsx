import colors from '@config/colors'
import { Mail, Phone } from 'lucide-react-native'
import { Image, Linking } from 'react-native'
import WhatsImg from '@assets/png/whatsapp.png'
export const contacts = [
  {
    icon: <Phone color={colors.disabled} />,
    value: '+213 561 90 86 40',
    onPress: () => {
      Linking.openURL('tel:0561908640')
    },
  },
  {
    icon: <Phone color={colors.disabled} />,
    value: '+213 561 90 86 25',
    onPress: () => {
      Linking.openURL('tel:+213561908625')
    },
  },
  {
    icon: <Phone color={colors.disabled} />,
    value: '+213 560 08 41 33',
    onPress: () => {
      Linking.openURL('tel:+213560084133')
    },
  },
  {
    icon: <Image source={WhatsImg} style={{ width: 24, height: 24 }} />,
    value: '+213 561 90 86 40',
    onPress: () => {
      Linking.openURL('whatsapp://send?phone=0561908640')
    },
  },

  {
    icon: <Image source={WhatsImg} style={{ width: 24, height: 24 }} />,
    value: '+213 561 90 86 25',
    onPress: () => {
      Linking.openURL('whatsapp://send?phone=+213561908625')
    },
  },

  {
    icon: <Image source={WhatsImg} style={{ width: 24, height: 24 }} />,
    value: '+213 560 08 41 33',
    onPress: () => {
      Linking.openURL('whatsapp://send?phone=+213560084133')
    },
  },
  {
    icon: <Mail color={colors.disabled} />,
    value: 'contact@buysell.com',
    onPress: () => {
      Linking.openURL('mailto:contact@buysell.com')
    },
  },
]
