import { useEffect, useRef } from 'react'
import { Alert, BackHandler } from 'react-native'

export default function useDoubleBackPressExit() {
  const backPressRef = useRef(0)

  useEffect(() => {
    const onBackPress = () => {
      if (backPressRef.current === 0) {
        backPressRef.current = 1

        return true
      } else if (backPressRef.current === 1) {
        Alert.alert('Quitter', 'Voulez-vous vraiment quitter ?', [
          { text: 'Annuler', style: 'cancel' },
          { text: 'Quitter', onPress: () => BackHandler.exitApp() },
        ])
      }
    }

    const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress)

    return () => backHandler.remove()
  }, [])
}
