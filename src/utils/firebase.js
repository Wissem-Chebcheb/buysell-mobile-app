import crashlytics from '@react-native-firebase/crashlytics'

export const logError = (e, context = '') => {
  if (context) {
    crashlytics().log(context)
  }
  const error = e instanceof Error ? e : new Error(JSON.stringify(e))
  crashlytics().recordError(error)
}
export const setCustomKey = (key, value) => {
  crashlytics().setAttribute(key, value)
}
export const triggerCrash = () => {
  crashlytics().crash()
}
