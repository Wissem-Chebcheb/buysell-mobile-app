import { FC, useState } from 'react'
import i18next, { changeLanguage, t } from 'i18next'
import { List } from 'react-native-paper'
import colors from '@config/colors'
import { wp } from '@utils/constants'
import { ChevronRight, ChevronLeft, Globe } from 'lucide-react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { View } from 'react-native'
import { NavigationProp, ParamListBase } from '@react-navigation/native'

interface Props {
  text: string
  navigation: NavigationProp<ParamListBase>
}
const LanguageScreen: FC<Props> = ({ text, navigation }) => {
  const [checked, setChecked] = useState(i18next.language ?? 'fr')
  const [expanded, setExpanded] = useState(false)
  const rotation = useSharedValue(0)

  const toggleAccordion = () => {
    setExpanded(!expanded)
    let targetRotation = 0
    if (!expanded) {
      targetRotation = i18next.language === 'ar' ? -90 : 90
    }
    rotation.value = withTiming(targetRotation, { duration: 200 })
  }

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotateZ: `${rotation.value}deg` }],
    }
  })

  const ChevronIcon = () => (
    <Animated.View style={animatedStyle}>
      {i18next.language === 'ar' ? (
        <ChevronLeft strokeOpacity={0.5} size={24} color={colors.goodBlack} />
      ) : (
        <ChevronRight strokeOpacity={0.5} size={24} color={colors.goodBlack} />
      )}
    </Animated.View>
  )
  const TranslateIcon = () => (
    <View style={{ marginTop: i18next.language === 'ar' ? 0 : 5 }}>
      <Globe size={24} color={colors.mainColor} />
    </View>
  )

  const getStyleItem = (code: string) => {
    return {
      color: colors.goodBlack,
      fontWeight: checked === code ? 700 : 500,
      textAlign: i18next.language === 'ar' ? 'right' : 'left',
    }
  }
  const handleSelectedLangue = (code: string) => () => {
    setChecked(code)
    changeLanguage(code)
    toggleAccordion()
  }
  const items = [
    {
      title: t('lang.french'),
      code: 'fr',
    },
    {
      title: t('lang.english'),
      code: 'en',
    },
    {
      title: t('lang.arabic'),
      code: 'ar',
    },
  ]
  return (
    <List.Accordion
      expanded={expanded}
      onPress={toggleAccordion}
      titleStyle={{
        color: colors.goodBlack,
        textAlign: i18next.language === 'ar' ? 'right' : 'left',
      }}
      style={{
        width: wp(105),
        paddingLeft: wp(7),
        backgroundColor: 'white',
      }}
      background={{ color: 'white' }}
      title={t(text)}
      right={() => (i18next.language === 'ar' ? <TranslateIcon /> : <ChevronIcon />)}
      left={() => (i18next.language !== 'ar' ? <TranslateIcon /> : <ChevronIcon />)}
    >
      {items.map((item, index) => (
        <List.Item
          key={item.code}
          onPress={handleSelectedLangue(item.code)}
          title={item.title}
          titleStyle={getStyleItem(item.code)}
        />
      ))}
    </List.Accordion>
    // <View style={styles.languageContainer}>
    //   <View style={styles.languageItemContainer}>
    //     <LanguageItem
    //       language={t('lang.french')}
    //       checked={checked}
    //       setChecked={setChecked}
    //       code={'fr'}
    //       styles={styles}
    //     />

    //     <LanguageItem
    //       language={t('lang.english')}
    //       checked={checked}
    //       setChecked={setChecked}
    //       code={'en'}
    //       styles={styles}
    //     />

    //     <LanguageItem
    //       language={t('lang.arabic')}
    //       checked={checked}
    //       setChecked={setChecked}
    //       code={'ar'}
    //       styles={styles}
    //     />
    //   </View>
    // </View>
  )
}

export default LanguageScreen
