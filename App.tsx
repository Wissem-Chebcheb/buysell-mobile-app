/* eslint-disable @typescript-eslint/no-explicit-any */
import Overlay from '@containers/modals/overlay'
import AuthNavigator from '@navigation/AuthNav'
import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native'
import React, { useEffect } from 'react'
import { StatusBar, useColorScheme, SafeAreaView } from 'react-native'
import '@i18n/i18n.config'
import BootSplash from 'react-native-bootsplash'
import { enableScreens } from 'react-native-screens'
import { PaperProvider } from 'react-native-paper'
import colors from '@config/colors'
import { Provider } from 'react-redux'
import { persistor, store } from '@services/redux/store'
import { PersistGate } from 'redux-persist/integration/react'
import crashlytics from '@react-native-firebase/crashlytics'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet'
import { MenuProvider } from 'react-native-popup-menu'
import { CopilotProvider } from 'react-native-copilot'
import { CustomTooltip } from '@screens/profile_screen/components/CustomTooltip/CustomTooltip'
import Toast, { BaseToast, ErrorToast, BaseToastProps } from 'react-native-toast-message'
import ConnectionBar from '@components/ConnectionBar'
import linking from './linking'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import ErrorBoundary from '@utils/ErrorBoundary'
import { requestPermissionsNotify } from './notifeeConfig'
import { requestUserPermission } from '@services/permissionsRequests'
import AccountDeactivatedModal from '@components/AccountDeactivatedModal'

const toastConfig = {
  /*
    Overwrite 'success' type,
    by modifying the existing `BaseToast` component
  */
  success: (props: BaseToastProps) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: colors.primary, width: '95%' }}
      text1Style={{
        fontSize: 14,
        fontFamily: 'Inter-Regular',
        fontWeight: '600',
      }}
      text2Style={{
        fontSize: 14,
        fontFamily: 'Inter-Regular',
      }}
    />
  ),
  /*
    Overwrite 'error' type,
    by modifying the existing `ErrorToast` component
  */
  error: (props: BaseToastProps) => (
    <ErrorToast
      {...props}
      style={{ borderLeftColor: colors.notificationColor, width: '95%' }}
      text1Style={{
        fontSize: 14,
        fontFamily: 'Inter-Regular',
        fontWeight: '600',
      }}
      text2Style={{
        fontSize: 14,
        fontFamily: 'Inter-Regular',
      }}
    />
  ),
}

function App(): React.JSX.Element {
  enableScreens()
  const isDarkMode = useColorScheme() === 'dark'
  const darkLightModeColors = {
    backgroundColor: colors.white,
    borders: colors.dividerColor,
    text: isDarkMode ? colors.white : colors.fontColor,
    icons: isDarkMode ? colors.white : colors.fontColor,
    primary: colors.mainColor,
    notification: colors.notificationColor,
    card: isDarkMode ? colors.dark : colors.backgroundColor,
    flex: 1,
  }

  const navigationRef = useNavigationContainerRef()
  useEffect(() => {
    crashlytics().log('App mounted.')

    const init = async () => {
      requestPermissionsNotify()
      requestUserPermission()
      await BootSplash.hide({ fade: true })
    }

    init().catch((error) => {})
  }, [])
  const roundedRectangleSvgPath = ({
    step,
    position,
    canvasSize,
    size,
  }: {
    step: any
    position: any
    canvasSize: any
    size: any
  }) => {
    const br = step?.name == 'second' ? 15 : 8 // border radius
    const sizeX = size.x._value - 2 * br
    const sizeY = size.y._value - 2 * br

    const _sizeX = 0 - sizeX
    const _sizeY = 0 - sizeY

    return `M 0 0 H ${canvasSize.x} V ${canvasSize.y} H 0 V 0 Z M ${position.x._value + br} ${position.y._value} Z h ${sizeX} a ${br} ${br} 0 0 1 ${br} ${br} v ${sizeY} a ${br} ${br} 0 0 1 -${br} ${br} h ${_sizeX} a ${br} ${br} 0 0 1 -${br} -${br} v ${_sizeY} a ${br} ${br} 0 0 1 ${br} -${br} z`
  }
  return (
    <ErrorBoundary onRetry={() => {}}>
      <PaperProvider>
        <Provider store={store}>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <BottomSheetModalProvider>
              <MenuProvider>
                <PersistGate loading={null} persistor={persistor}>
                  <AccountDeactivatedModal navigationRef={navigationRef} />
                  <CopilotProvider
                    androidStatusBarVisible
                    overlay="svg"
                    svgMaskPath={roundedRectangleSvgPath}
                    arrowSize={30}
                    arrowColor={colors.white}
                    tooltipStyle={{ backgroundColor: '#fff', borderRadius: 10, flex: 1 }}
                    animated={true}
                    tooltipComponent={CustomTooltip}
                    labels={{
                      next: 'Suivant',
                      finish: 'Compris',
                    }}
                  >
                    <SafeAreaProvider>
                      <NavigationContainer
                        ref={navigationRef}
                        linking={linking}
                        theme={{
                          dark: false,
                          colors: {
                            background: darkLightModeColors.backgroundColor,
                            border: darkLightModeColors.borders,
                            text: darkLightModeColors.text,
                            primary: darkLightModeColors.primary,
                            notification: darkLightModeColors.notification,
                            card: darkLightModeColors.card,
                          },
                        }}
                      >
                        <SafeAreaView style={[darkLightModeColors]}>
                          <StatusBar barStyle={'default'} />
                          <ConnectionBar />
                          <AuthNavigator navigationRef={navigationRef} />
                          <Overlay />
                        </SafeAreaView>
                      </NavigationContainer>
                    </SafeAreaProvider>
                    <Toast config={toastConfig} />
                  </CopilotProvider>
                </PersistGate>
              </MenuProvider>
            </BottomSheetModalProvider>
          </GestureHandlerRootView>
        </Provider>
      </PaperProvider>
    </ErrorBoundary>
  )
}

export default App
