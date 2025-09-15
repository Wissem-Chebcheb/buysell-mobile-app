/* eslint-disable @typescript-eslint/no-explicit-any */
import { Alert, Linking, PermissionsAndroid, Platform } from 'react-native'
import { PERMISSIONS, request, requestNotifications, RESULTS } from 'react-native-permissions'
import messaging from '@react-native-firebase/messaging'
import { logError } from '@utils/firebase'

export const requestUserPermission2 = async () => {
  await requestNotifications(['alert', 'sound', 'badge'])
    .then((result: any) => {})
    .catch((error: any) => {
      logError(error)
    })
}

export async function requestUserPermission() {
  if (Platform.OS === 'android') {
    try {
      const authorizationStatus = await messaging().requestPermission()

      const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        {
          title: 'Storage Permission',
          message: 'App needs access to your storage to read files',
          buttonPositive: 'OK',
          buttonNegative: 'Cancel',
        }
      )
      if (result === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('Storage Permission Granted.')
      } else if (result === PermissionsAndroid.RESULTS.DENIED) {
        console.log('Storage Permission Denied.')
      } else if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
        console.log('Storage Permission Denied with Never Ask Again.')
      }
    } catch (error) {
      logError(error)
    }
  } else if (Platform.OS === 'ios') {
    try {
      const granted = await messaging().requestPermission()
    } catch (error) {
      logError(error)
    }
  }
}

export const openAppSettings = async () => {
  if (Platform.OS === 'android') {
    await Linking.openSettings()
  }
}
export const requestAllPermissions = async () => {
  if (Platform.OS === 'android') {
    try {
      const permissions = [
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE, // Sauvegarder des photos
        PermissionsAndroid.PERMISSIONS.CAMERA, // Utiliser la caméra
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO, // Enregistrer l'audio
      ]
      await PermissionsAndroid.requestMultiple(permissions)
    } catch (err) {
      logError(err)
    }
  } else if (Platform.OS === 'ios') {
    const permissions = [
      PERMISSIONS.IOS.CAMERA, // Caméra
      PERMISSIONS.IOS.PHOTO_LIBRARY, // Galerie
      PERMISSIONS.IOS.MICROPHONE, // Microphone
    ]
    for (const perm of permissions) {
      await request(perm)
    }
  }
}
