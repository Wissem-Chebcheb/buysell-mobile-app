import crashlytics from '@react-native-firebase/crashlytics'
import { node } from 'prop-types'
import React, { Component } from 'react'
import { SafeAreaView, Text, View } from 'react-native'
import PrimaryButton from '@components/basic/buttons/primary_button'
import colors from '@config/colors'
import { TriangleAlert } from 'lucide-react-native'
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = {}
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch(error, errorInfo) {
    if (errorInfo && errorInfo.componentStack) {
      crashlytics().log(errorInfo.componentStack)
    }
    crashlytics().recordError(error, error.message ? error.message : undefined)
  }
  onRestart() {
    this.setState({ hasError: false })
    this.props.onRetry?.()
  }
  render() {
    const { hasError } = this.state
    const { children } = this.props
    if (hasError) {
      return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', justifyContent: 'center' }}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <View
              style={{
                backgroundColor: 'white',
                borderRadius: 12,
                padding: 32,
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 3,
                width: '90%',
                maxWidth: 400,
              }}
            >
              <TriangleAlert
                size={64}
                style={{ fontWeight: 'bold', color: '#721c22', opacity: 0.9, marginBottom: 8 }}
              />
              <Text
                style={{
                  fontSize: 22,
                  fontWeight: '600',
                  color: '#721c24',
                  opacity: 0.9,
                  marginBottom: 12,
                }}
              >
                Erreur inattendue
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  color: '#721c24',
                  marginBottom: 24,
                  textAlign: 'center',
                  lineHeight: 22,
                  opacity: 0.9,
                }}
              >
                Une erreur s'est produite. Veuillez réessayer ou revenir à l'écran de
                connexion.
              </Text>
              <PrimaryButton
                onPress={() => this.onRestart()}
                text="Retour à la connexion"
                textStyle={{ color: colors.mainColor }}
                style={{
                  width: '100%',
                  backgroundColor: 'white',
                  borderWidth: 1,
                  borderColor: colors.mainColor,
                }}
              />
            </View>
          </View>
        </SafeAreaView>
      )
    }
    return children
  }
}
ErrorBoundary.propTypes = {
  children: node,
}
ErrorBoundary.defaultProps = {
  children: null,
}
export default ErrorBoundary
