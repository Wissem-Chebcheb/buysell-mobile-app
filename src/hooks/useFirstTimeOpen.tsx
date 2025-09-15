import AsyncStorage from '@react-native-async-storage/async-storage'
import { logError } from '@utils/firebase'
import { useEffect, useState } from 'react'

export const useFirstTimeOpen = () => {
  const [isFirstTime, setIsFirstTime] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const checkFirstTimeOpen = async () => {
      try {
        const hasOpened = await AsyncStorage.getItem('hasOpened')
        !hasOpened ? setIsFirstTime(true) : setIsFirstTime(false)
      } catch (e) {
        logError(e)
      } finally {
        setIsLoading(false)
      }
    }
    checkFirstTimeOpen()
  }, [])

  return { isFirstTime, isLoading }
}
