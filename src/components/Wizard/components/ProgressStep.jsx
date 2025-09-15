import React from 'react'
import { View, ScrollView } from 'react-native'
import PropTypes from 'prop-types'

const ProgressStep = ({
  label,
  onNext,
  onPrevious,
  onSubmit,
  setActiveStep,
  activeStep,
  nextBtnStyle = {},
  nextBtnTextStyle = {},
  nextBtnDisabled = false,
  previousBtnStyle = {},
  previousBtnTextStyle = {},
  previousBtnDisabled = false,
  scrollViewProps = {},
  viewProps = {},
  errors = false,
  removeBtnRow = false,
  scrollable = true,
  loadingNext = false,
  children,
}) => {
  return (
    <View style={{ flex: 1 }}>
      {scrollable ? (
        <ScrollView {...scrollViewProps}>{children}</ScrollView>
      ) : (
        <View {...viewProps}>{children}</View>
      )}
    </View>
  )
}

ProgressStep.propTypes = {
  label: PropTypes.string,
  onNext: PropTypes.func,
  onPrevious: PropTypes.func,
  onSubmit: PropTypes.func,
  setActiveStep: PropTypes.func,
  activeStep: PropTypes.number.isRequired,
  nextBtnText: PropTypes.string,
  previousBtnText: PropTypes.string,
  finishBtnText: PropTypes.string,
  stepCount: PropTypes.number.isRequired,
  nextBtnStyle: PropTypes.object,
  nextBtnTextStyle: PropTypes.object,
  nextBtnDisabled: PropTypes.bool,
  previousBtnStyle: PropTypes.object,
  previousBtnTextStyle: PropTypes.object,
  previousBtnDisabled: PropTypes.bool,
  scrollViewProps: PropTypes.object,
  viewProps: PropTypes.object,
  errors: PropTypes.bool,
  removeBtnRow: PropTypes.bool,
  scrollable: PropTypes.bool,
  loadingNext: PropTypes.bool,
  children: PropTypes.node.isRequired,
}

export default ProgressStep
