import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import colors from '@config/colors'
import { Check, MapPin, X } from 'lucide-react-native'

interface Step {
  name: string
  detail: string
}

interface VerticalStepIndicatorProps {
  steps: Step[]
  currentStep: number
  totalSteps: number
  status: string
}
const getIcon = (i: number, totalSteps: number, status: string) => {
  if (i === totalSteps - 1) {
    return <MapPin size={15} color={colors.white} />
  } else if (status === 'canceled' || status === 'rejected') {
    return <X size={15} color={colors.white} />
  } else {
    return <Check size={15} color={colors.white} />
  }
}
const VerticalStepIndicator: React.FC<VerticalStepIndicatorProps> = ({
  steps,
  currentStep,
  totalSteps,
  status,
}) => {
  return (
    <View style={{ flexDirection: 'row' }}>
      <View style={styles.stepLineContainer}></View>
      <View style={{ flex: 1, gap: 8 }}>
        {steps.map((step, i) => (
          <View style={styles.stepContainer} key={i}>
            <View style={styles.stepIndicator}>
              <View
                style={[
                  styles.stepIndicatorText,
                  isStepActive(i)
                    ? i == 1 && (status == 'rejected' || status == 'canceled')
                      ? styles.canceledStepIndicator
                      : styles.currentStepIndicator
                    : null,
                ]}
              >
                {getIcon(i, totalSteps, status)}
              </View>
              {i !== totalSteps - 1 && (
                <View
                  style={[
                    styles.stepLine,
                    i < currentStep ? styles.currentStepIndicator : null,
                  ]}
                ></View>
              )}
            </View>
            <View style={styles.step}>
              <Text
                style={{
                  color: '#2C2C2C',
                  fontSize: 14,
                  lineHeight: 21,
                  fontFamily: 'Inter-Regular',
                }}
              >
                {step.name}
              </Text>
              {step.detail ? (
                <Text
                  style={{
                    color: '#949695',
                    fontSize: 12,
                    lineHeight: 14,
                    fontFamily: 'Inter-Regular',
                  }}
                >
                  {step.detail}
                </Text>
              ) : null}
            </View>
          </View>
        ))}
      </View>
    </View>
  )

  function isStepActive(stepIndex: number): boolean {
    return stepIndex <= currentStep
  }
}

const styles = StyleSheet.create({
  stepLineContainer: {
    width: 50,
    alignItems: 'center',
    paddingVertical: 25,
  },
  stepContainer: {
    flexDirection: 'row',
    minHeight: 50,
    position: 'relative',
  },
  stepLine: {
    top: 5,
    width: 1.5,
    height: '100%',
    backgroundColor: colors.disabled,
  },
  currentStepIndicator: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  canceledStepIndicator: {
    borderColor: colors.drak,
    backgroundColor: colors.drak,
  },
  stepIndicator: {
    width: 50,
    alignItems: 'center',
    position: 'absolute',
    top: 12.5,
    left: -50,
    zIndex: 99,
  },
  stepIndicatorText: {
    color: colors.white,
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    height: 24,
    width: 24,
    borderRadius: 50,
    padding: 4,
    borderColor: colors.disabled,
    borderWidth: 1,
    backgroundColor: colors.white,
    zIndex: 2,
  },

  step: {
    minHeight: 50,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
})

export default VerticalStepIndicator
