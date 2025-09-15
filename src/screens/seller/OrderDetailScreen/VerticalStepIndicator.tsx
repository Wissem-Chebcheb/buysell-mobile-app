import React from 'react'
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import colors from '@config/colors'
import { Check, MapPin, Printer, X } from 'lucide-react-native'
import { STATUS_COMPLETED } from '@utils/constants'
import { t } from 'i18next'
import { Menu, MenuOption, MenuOptions, MenuTrigger } from 'react-native-popup-menu'
import Body from '@components/Text/Body'
import { optionStyles } from '../ProductListScreen/ProductItem/ProductItem'

interface Step {
  name: string
  detail: string
}

interface VerticalStepIndicatorProps {
  steps: Step[]
  currentStep: number
  totalSteps: number
  status: string
  printSlip: (modal: 1 | 2) => void
  loadingSlip: boolean
  hasDeliveryCompany?: boolean
}

const SlipItem = ({ printSlip }: { printSlip: (modal: 1 | 2) => void }) => (
  <Menu style={{ alignItems: 'flex-end' }}>
    <MenuTrigger>
      <View
        style={{
          alignItems: 'center',
          flexDirection: 'row',
          gap: 5,
          marginTop: -10,
          marginLeft: 10,
        }}
      >
        <Text
          style={{
            color: colors.purpleColor,
            fontSize: 12,
            lineHeight: 14,
            fontFamily: 'Inter-Bold',
          }}
        >
          {t('common.slip')}
        </Text>
        <Printer size={20} color={colors.purpleColor} />
      </View>
    </MenuTrigger>
    <MenuOptions customStyles={optionStyles}>
      <MenuOption onSelect={() => printSlip(1)}>
        <Body.B14 text={`${t('common.slip')} 10x15`} />
      </MenuOption>
      <View style={{ height: 1, width: '100%', backgroundColor: colors.tagBorders }} />
      <MenuOption onSelect={() => printSlip(2)}>
        <Body.B14 text={`${t('common.slip')} 15x20`} />
      </MenuOption>
    </MenuOptions>
  </Menu>
)
const VerticalStepIndicator: React.FC<VerticalStepIndicatorProps> = ({
  steps,
  currentStep,
  totalSteps,
  status,
  printSlip,
  loadingSlip,
  hasDeliveryCompany,
}) => {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <View style={styles.stepLineContainer}></View>
      <View style={{ flex: 1, gap: 8 }}>
        {steps.map((step, i) => {
          const IS_COMPLETED = STATUS_COMPLETED.includes(status)
          return (
            <View style={styles.stepContainer} key={i}>
              <View style={styles.stepIndicator}>
                {IS_COMPLETED && i === totalSteps - 1 ? (
                  <View style={{ alignItems: 'center', flexDirection: 'row' }}>
                    <MapPin
                      size={35}
                      color={IS_COMPLETED ? colors.white : colors.gray}
                      fill={IS_COMPLETED ? colors.primary : colors.white}
                    />
                  </View>
                ) : (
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
                    {status == 'canceled' || status == 'rejected' ? (
                      <X size={15} color={colors.white} />
                    ) : (
                      <Check size={15} color={colors.white} />
                    )}
                  </View>
                )}
                {i !== totalSteps - 1 && (
                  <View
                    style={[
                      styles.stepLine,
                      i < currentStep ? styles.currentStepIndicator : null,
                    ]}
                  ></View>
                )}
              </View>
              <View
                style={{
                  alignItems: 'center',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
              >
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
                {i === 0 &&
                  hasDeliveryCompany &&
                  !['pending', 'rejected', 'canceled'].includes(status) &&
                  (loadingSlip ? (
                    <View style={{ marginTop: -10, marginLeft: 30 }}>
                      <ActivityIndicator color={colors.disabled} />
                    </View>
                  ) : (
                    <SlipItem printSlip={printSlip} />
                  ))}
              </View>
            </View>
          )
        })}
      </View>
    </View>
  )

  function isStepActive(stepIndex: number): boolean {
    return stepIndex <= currentStep
  }
}

const styles = StyleSheet.create({
  stepLineContainer: {
    width: 35,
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
