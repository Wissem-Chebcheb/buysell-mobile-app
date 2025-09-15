import React, { useMemo } from 'react'
import { View } from 'react-native'
import PropTypes from 'prop-types'
import StepIcon from './StepIcon'
import Animated, { FadeInLeft } from 'react-native-reanimated'

const ProgressSteps = ({
  isComplete,
  setActiveStep,
  activeStep,
  topOffset,
  marginBottom,
  children,
}) => {
  const stepCount = useMemo(() => React.Children.count(children), [children])

  const renderStepIcons = () => {
    return Array.from({ length: stepCount }).map((_, i) => {
      const isCompletedStep = isComplete ? true : i < activeStep
      const isActiveStep = isComplete ? false : i === activeStep

      return (
        <Animated.View
          entering={FadeInLeft.delay(200 * i)
            .duration(700)
            .damping(5)}
          key={i}
        >
          <StepIcon
            stepNum={i + 1}
            label={children?.[i]?.props.label}
            isFirstStep={i === 0}
            isLastStep={i === stepCount - 1}
            isCompletedStep={isCompletedStep}
            isActiveStep={isActiveStep}
          />
        </Animated.View>
      )
    })
  }

  const styles = {
    stepIcons: {
      position: 'relative',
      justifyContent: 'space-evenly',
      alignSelf: 'center',
      flexDirection: 'row',
      top: 20,
      marginBottom: 40,
    },
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.stepIcons}>{renderStepIcons()}</View>
      <View style={{ flex: 1 }}>
        {React.cloneElement(children[activeStep], {
          setActiveStep,
          activeStep,
          stepCount,
        })}
      </View>
    </View>
  )
}

ProgressSteps.propTypes = {
  isComplete: PropTypes.bool,
  activeStep: PropTypes.number,
  topOffset: PropTypes.number,
  marginBottom: PropTypes.number,
  children: PropTypes.node.isRequired,
  setActiveStep: PropTypes.any,
}

ProgressSteps.defaultProps = {
  isComplete: false,
  activeStep: 0,
  topOffset: 30,
  marginBottom: 50,
}

export default ProgressSteps
