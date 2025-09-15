import { View, Text } from 'react-native'
import colors from '@config/colors'
import { OctagonAlert } from 'lucide-react-native'
import { t } from 'i18next'

const CommingSoonScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <OctagonAlert size={46} color={colors.drak} />
      <Text
        style={{ fontSize: 36, lineHeight: 44, fontFamily: 'Inter-Bold', color: colors.drak }}
      >
        {t('common.soon')}
      </Text>
    </View>
  )
}

export default CommingSoonScreen
