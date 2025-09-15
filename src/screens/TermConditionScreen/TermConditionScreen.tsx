import colors from '@config/colors'
import { useState } from 'react'
import { View, ScrollView } from 'react-native'
import SegmentedController from '@screens/CategoryScreen/components/SegmentedController/SegmentedController'
import styles from './style'
import ConditionItem from './components/ConditionItem'
import {
  mentionsData,
  termData,
  mentionsDataAr,
  mentionsDataEn,
  termDataAr,
  termDataEn,
} from './data'
import i18next, { t } from 'i18next'

const TermConditionScreen: React.FC = ({ route }) => {
  const [selectedIndex, setSelectedIndex] = useState(route?.params?.termes ? 1 : 0)
  // const options = [t('common.legal_mentions'), t('common.terms_and_conditions')]
  const options = [t('common.legal_mentions')]
  let values1 = mentionsData
  let values2 = termData
  const lang = i18next.language
  if (lang === 'fr') {
    values1 = mentionsData
    values2 = termData
  } else if (lang === 'ar') {
    values1 = mentionsDataAr
    values2 = termDataAr
  } else {
    values1 = mentionsDataEn
    values2 = termDataEn
  }

  return (
    <View style={styles.container}>
      <View style={styles.controlledContainer}>
        <SegmentedController
          selectedIndex={selectedIndex}
          setSelectedIndex={setSelectedIndex}
          options={options}
          color={colors.primary}
          textSize={14}
        />
      </View>
      <ScrollView style={styles.scrollContainer}>
        <View style={styles.itemContainer}>
          {selectedIndex === 0
            ? values1.map((condition, index) => (
                <ConditionItem key={index} title={condition.title} text={condition.text} />
              ))
            : values2.map((term, index) => (
                <ConditionItem key={index} title={term.title} text={term.text} />
              ))}
        </View>
      </ScrollView>
    </View>
  )
}

export default TermConditionScreen
