import Body from '@components/Text/Body'
import colors from '@config/colors'
import { Lightbulb } from 'lucide-react-native'
import React from 'react'
import {
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
  type TextStyle,
  type TextProps,
} from 'react-native'

type Props = {
  wrapperStyle?: StyleProp<ViewStyle>
  style?: StyleProp<TextStyle>
} & Omit<TextProps, 'style'>

export const Button = ({ wrapperStyle, style, ...rest }: Props) => (
  <View style={[styles.button, wrapperStyle]}>
    <Text style={[styles.buttonText, style]} {...rest} />
  </View>
)

import { useCopilot, TooltipProps } from 'react-native-copilot'

export const CustomTooltip = ({ labels }: TooltipProps) => {
  const { goToNext, stop, currentStep, isLastStep, totalStepsNumber } = useCopilot()

  const handleStop = () => {
    void stop()
  }
  const handleNext = () => {
    void goToNext()
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.tooltipContainer}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <Lightbulb color={'#FF8900'} />
            <Body.B14 text={'Astuce'} color={'#FF8900'} />
          </View>
          <Body.B14
            text={currentStep?.order + '/' + totalStepsNumber}
            color={colors.disabled}
          />
        </View>
        <Body.B14 text={currentStep?.text + ''} color={colors.goodBlack} />
      </View>
      <View style={{ marginBottom: 10 }} />
      <View style={[styles.bottomBar]}>
        {!isLastStep ? (
          <TouchableOpacity
            onPress={handleNext}
            style={{
              padding: 15,
              borderColor: colors.primary,
              borderWidth: 1,
              borderRadius: 12,
              width: '100%',
            }}
          >
            <Body.B16
              text={labels.next + ''}
              color={colors.primary}
              textAlign="center"
              fontWeight={'Bold'}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={handleStop}
            style={{
              padding: 15,
              borderColor: colors.primary,
              borderWidth: 1,
              borderRadius: 12,
              width: '100%',
            }}
          >
            <Body.B16
              text={labels.finish + ''}
              color={colors.primary}
              fontWeight={'Bold'}
              textAlign="center"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  tooltip: {
    flex: 1,
    width: '100%',
    position: 'absolute',
    paddingTop: 15,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    borderRadius: 3,
    overflow: 'hidden',
  },
  tooltipText: {},
  tooltipContainer: {
    width: '100%',
    flex: 1,
    gap: 10,
  },

  bottomBar: {
    marginVertical: 10,
    flexDirection: 'row',
  },
  button: {
    padding: 10,
  },
  buttonText: {
    color: '#27ae60',
  },
  arrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 10,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: colors.disabled, // Match this with your tooltip background color
    marginBottom: -10,
  },
})
