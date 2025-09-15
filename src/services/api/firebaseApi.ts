/* eslint-disable @typescript-eslint/no-explicit-any */
import { GoogleSignin } from '@react-native-google-signin/google-signin'
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { Platform } from 'react-native'
import { logError } from '@utils/firebase'

export const logOut = async () => {
  try {
    await auth()
      .signOut()
      .then(() => {})
      .catch((error) => {
        logError(error)
      })
  } catch (error: any) {
    // if (axios.isAxiosError(error)) {
    // } else {
    logError(error)

    // }
  }
}

export async function onGoogleButtonPress() {
  // Check if your device supports Google Play
  if ((await GoogleSignin.isSignedIn()) && Platform.OS !== 'ios') {
    await GoogleSignin.revokeAccess()
  }

  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true })
  // Get the users ID token
  const userInfo = await GoogleSignin.signIn()

  // Create a Google credential with the token
  const googleCredential = auth.GoogleAuthProvider.credential(userInfo.idToken)

  // Sign-in the user with the credential
  return await auth().signInWithCredential(googleCredential)
}

/* export async function googleLoginButtonAfterLogin(
  authRes: FirebaseAuthTypes.UserCredential,
) {
  const firebaseToken = await authRes.user.getIdToken();
  const data = await sendTokenToBackend(firebaseToken);
  return data;
}
 */
// export async function onFacebookButtonPress() {
//   // Attempt login with permissions

//   const result = await LoginManager.logInWithPermissions(['public_profile', 'email'])
//     .then((success) => {
//       if (success.isCancelled) {
//         throw new Error('User cancelled the login process')
//       }
//     })
//     .catch((error) => {
//       logError(error)
//     })

//   // Once signed in, get the users AccessToken

//   try {
//     const data = await AccessToken.getCurrentAccessToken()

//     // Create a Firebase credential with the AccessToken

//     if (data) {
//       const facebookCredential = auth.FacebookAuthProvider.credential(data.accessToken)

//       // Sign-in the user with the credential
//       const authRes = await auth().signInWithCredential(facebookCredential)

//       return authRes
//     }
//     return null
//   } catch (error) {
//     logError(error)
//   }
// }

export async function onSendEmailLink(email: string) {
  const actionCodeSettings: FirebaseAuthTypes.ActionCodeSettings = {
    url: 'https://deeplink-test-buysell.web.app',
    handleCodeInApp: true,
  }
  try {
    await auth().sendSignInLinkToEmail(email, actionCodeSettings)
    await AsyncStorage.setItem('emailForSignIn', email)
  } catch (error) {
    logError(error)
  }
}

export async function onEmailSignInWithLink(link: string, email: string) {
  try {
    // const email = await AsyncStorage.getItem('emailForSignIn')
    const userCredential = await auth().signInWithEmailLink(email as string, link)
    return userCredential
  } catch (error) {
    logError(error)
  }
}
