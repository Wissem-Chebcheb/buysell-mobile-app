/* eslint-disable react/prop-types */
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { t } from 'i18next'
import { LayoutChangeEvent, TouchableOpacity, View } from 'react-native'

interface InfoProps {
  info: string
  showMore: 0 | 2
  handleTextLayout: (event: LayoutChangeEvent) => void
  lineCount: number
  handleShowMore: () => void
}

const InfoSection: React.FC<InfoProps> = (props) => {
  return (
    <View>
      <Body.B14
        text={props.info ?? 'Aucune description'}
        color={colors.disabled}
        numberOfLines={props.showMore}
        onLayout={props.handleTextLayout}
      />
      {props.lineCount > 2 && (
        <TouchableOpacity onPress={props.handleShowMore}>
          <Body.B14
            text={props.showMore == 2 ? t('common.more') : t('common.less')}
            fontWeight={'SemiBold'}
            style={{ textDecorationLine: 'underline' }}
          />
        </TouchableOpacity>
      )}
    </View>
  )
}

export default InfoSection
