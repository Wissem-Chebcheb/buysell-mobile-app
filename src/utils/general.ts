import EmptyImg from '@assets/png/empty.png'
import BottomSheet from '@gorhom/bottom-sheet'
import { EventDetail } from '@notifee/react-native'
import { DocumentPickerResponse, pick, types } from '@react-native-documents/picker'
import { FirebaseMessagingTypes } from '@react-native-firebase/messaging'
import { NavigationContainerRefWithCurrent } from '@react-navigation/native'
import { FetchArgs, fetchBaseQuery, retry } from '@reduxjs/toolkit/query'
import { setIsSeller } from '@services/redux/features/user/userSlice'
import { ErrorCode, Section, TagType } from '@Types/global.types'
import axios from 'axios'
import { t } from 'i18next'
import moment from 'moment-timezone'
import 'moment/dist/locale/de'
import 'moment/locale/ar'
import 'moment/locale/en-gb'
import 'moment/locale/en-in'
import 'moment/locale/fr'
import { Dispatch, SetStateAction } from 'react'
import { Alert, BackHandler } from 'react-native'
import Config from 'react-native-config'
import { ImagePickerResponse } from 'react-native-image-picker'
import Toast from 'react-native-toast-message'
import { logError } from './firebase'
/* eslint-disable @typescript-eslint/no-explicit-any */
export const isEqual = (table1: any[], table2: any[]) => {
  if (table1.length !== table2.length) return false

  for (let i = 0; i < table1.length; i++) {
    const item1 = table1[i]
    const item2 = table2[i]

    if (JSON.stringify(item1) !== JSON.stringify(item2)) {
      return false
    }
  }

  return true
}
export const formatTimeAgo = (date: string, locale: string) => {
  if (!date) return t('common.just_now')
  const now = new Date()
  const givenDate = new Date(date)

  if (isNaN(givenDate.getTime())) return t('common.just_now')

  const diffInSeconds = Math.floor((now.getTime() - givenDate.getTime()) / 1000)

  const secondsInMinute = 60
  const secondsInHour = secondsInMinute * 60
  const secondsInDay = secondsInHour * 24
  const secondsInMonth = secondsInDay * 30 // approximate
  const secondsInYear = secondsInDay * 365 // approximate

  let result = ''

  if (diffInSeconds < 5) {
    if (locale === 'fr') {
      result = 'à l\'instant'
    } else if (locale === 'en') {
      result = 'just now'
    } else if (locale === 'ar') {
      result = 'الآن'
    }
  } else if (diffInSeconds < secondsInMinute) {
    const seconds = diffInSeconds
    if (locale === 'fr') {
      result = `${seconds} seconde${seconds > 1 ? 's' : ''}`
    } else if (locale === 'en') {
      result = `${seconds} second${seconds > 1 ? 's' : ''}`
    } else if (locale === 'ar') {
      result = `${seconds} ثانية`
    }
  } else if (diffInSeconds < secondsInHour) {
    const minutes = Math.floor(diffInSeconds / secondsInMinute)
    if (locale === 'fr') {
      result = `${minutes} minute${minutes > 1 ? 's' : ''}`
    } else if (locale === 'en') {
      result = `${minutes} minute${minutes > 1 ? 's' : ''}`
    } else if (locale === 'ar') {
      result = `${minutes} دق${minutes > 1 ? 'ائق' : 'يقة'}`
    }
  } else if (diffInSeconds < secondsInDay) {
    const hours = Math.floor(diffInSeconds / secondsInHour)
    if (locale === 'fr') {
      result = `${hours} heure${hours > 1 ? 's' : ''}`
    } else if (locale === 'en') {
      result = `${hours} hour${hours > 1 ? 's' : ''}`
    } else if (locale === 'ar') {
      result = `${hours} ساع${hours > 1 ? 'ات' : 'ة'}`
    }
  } else if (diffInSeconds < secondsInMonth) {
    const days = Math.floor(diffInSeconds / secondsInDay)
    if (locale === 'fr') {
      result = `${days} jour${days > 1 ? 's' : ''}`
    } else if (locale === 'en') {
      result = `${days} day${days > 1 ? 's' : ''}`
    } else if (locale === 'ar') {
      result = `${days} يوم`
    }
  } else if (diffInSeconds < secondsInYear) {
    const months = Math.floor(diffInSeconds / secondsInMonth)
    if (locale === 'fr') {
      result = `${months} mois`
    } else if (locale === 'en') {
      result = `${months} month${months > 1 ? 's' : ''}`
    } else if (locale === 'ar') {
      result = `${months} ${months > 1 ? 'أ' : ''}شهر`
    }
  } else {
    const years = Math.floor(diffInSeconds / secondsInYear)
    if (locale === 'fr') {
      result = `${years} an${years > 1 ? 's' : ''}`
    } else if (locale === 'en') {
      result = `${years} year${years > 1 ? 's' : ''}`
    } else if (locale === 'ar') {
      result = `${years} سن${years > 1 ? 'وات' : 'ة'}`
    }
  }

  return result
}
export const formatDate = (dateString: string | number | null | undefined, lang: string, format?: string) => {
  if (!dateString || dateString === 'NaN' || (typeof dateString === 'number' && isNaN(dateString))) return 'Invalid date'
  moment.locale(lang)
  const date = moment(dateString)
  if (!date.isValid()) return 'Invalid date'
  const formatted = date
    .tz('Africa/Algiers')
    .format(format ? format : 'D MMM YYYY HH:mm')
  // Additional check for NaN in formatted result
  if (formatted.includes('NaN') || formatted.includes('Invalid')) return 'Invalid date'
  return formatted
}
export const getRandomValue = <T extends string>(list: T[]): T =>
  list[Math.floor(Math.random() * list.length)]

export const checkAuthAndRedirect = (
  logoutBottomSheetRef: React.RefObject<BottomSheet> | null,
  loggedIn?: boolean
) => {
  if (!loggedIn) {
    logoutBottomSheetRef?.current?.snapToIndex(0)
    return false
  }
  return true
}

export const getLabelComments = (Countcomments: number, page: number, totalPages: number) => {
  if (Countcomments === 0) {
    return t('common.no_comment')
  } else if (Countcomments > 0) {
    if (page < totalPages) {
      return t('common.author_comment')
    } else {
      return null
    }
  } else {
    return null
  }
}
export const handleErrorSellerForm = ({ error }: { error: any }) => {
  let messageError = t('common.error')
  if (error.data.code === ErrorCode.DUPLICATED_EMAIL) {
    messageError = t('common.email_already')
  } else if (error.data.code === ErrorCode.DUPLICATED_PHONE) {
    messageError = t('common.phone_already')
  } else if (error.data.code === ErrorCode.DUPLICATED_NAME) {
    messageError = t('common.seller_already')
  }

  Toast.show({
    type: 'error',
    text1: messageError,
    visibilityTime: 4000,
  })
}

export const extractCode = (message: string) => {
  // Expression régulière pour capturer un code numérique de longueur variable avant ':'
  const regex = /^(\d+):/ // `\d+` signifie un ou plusieurs chiffres
  const match = message.match(regex)

  // Retourne le code s'il est trouvé, sinon null
  return match ? match[1] : null
}
export function tokenMiddleware() {}
export const staggeredBaseQueryWithBailOut = retry(
  async (args: string | FetchArgs, authApiSlice, extraOptions) => {
    const result = await fetchBaseQuery({
      baseUrl: `${Config.BASE_URL}`,
    })(args, authApiSlice, extraOptions)
    if (result.error?.status === 401) {
      axios
        .post(
          `${Config.BASE_URL}/auth/refresh-tokens`,
          {},
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${(authApiSlice.getState() as any)?.auth?.tokens?.refreshToken?.token}`,
            },
          }
        )
        .then((resp) => {
          const newTokens = resp?.data?.tokens

          if (newTokens) {
            axios.defaults.headers.common['Authorization'] =
              `Bearer ${newTokens.accessToken.token}`
            authApiSlice.dispatch({
              type: 'auth/login',
              payload: { tokens: newTokens },
            })
          }
        })
        .catch((error) => {
          logError(error)
          authApiSlice.dispatch({ type: 'auth/logout' })
        })
      // retry.fail(result.error)
    }

    return result
  },
  {
    maxRetries: 3,
  }
)
export const loadMoreData = ({
  isFetching,
  totalPages,
  page,
  setPage,
}: {
  isFetching: boolean
  totalPages: number
  page: number
  setPage: Dispatch<SetStateAction<number>>
}) => {
  if (!isFetching && totalPages && page < totalPages) {
    setPage((prevPage) => prevPage + 1)
  }
}
export const refreshData = ({
  refetch,
  setPage,
}: {
  refetch: () => void
  setPage: Dispatch<SetStateAction<number>>
}) => {
  setPage(1)
  refetch()
}
const getStorePicture = (profilePath: string) => {
  if (profilePath) {
    return {
      uri: `${Config.BASE_URL}/${profilePath}`,
    }
  } else {
    return EmptyImg
  }
}

export const redirectPushNotification = ({
  message,
  navigationRef,
  isSeller,
  dispatch,
  initial,
}: {
  message: FirebaseMessagingTypes.RemoteMessage
  navigationRef: NavigationContainerRefWithCurrent<ReactNavigation.RootParamList>
  isSeller: boolean | null
  dispatch: any
  initial?: boolean
}) => {
  if (message?.data?.order_id) {
    if (message?.data?.receiverType === 'client') {
      !initial && dispatch(setIsSeller({ isSeller: false }))
      navigationRef.navigate('OrderDetail', {
        orderId: message.data.order_id,
      })
    } else {
      !initial && dispatch(setIsSeller({ isSeller: true }))
      navigationRef.navigate('OrderSellerDetail', {
        orderId: message.data.order_id,
      })
    }
    return
  }
  if (message?.data?.room_id) {
    if (message?.data?.receiverType === 'client') {
      !initial && dispatch(setIsSeller({ isSeller: false }))
      navigationRef.navigate('Discussion', {
        title: message.data.sender_name,
        logo: getStorePicture(message.data.store_profile_path),
        room: { id: message?.data?.room_id },
      })
    } else {
      !isSeller && !initial && dispatch(setIsSeller({ isSeller: true }))
      navigationRef.navigate('Discussion', {
        title: message.data.sender_name,
        fullName: message?.data?.sender_name,
        room: { id: message?.data?.room_id },
      })
    }
    return
  }

  if (message?.data?.offerId) {
    !initial && dispatch(setIsSeller({ isSeller: true }))
    navigationRef.navigate('ProductSellerDetail', { id: message?.data?.offerId })
    return
  }
}
export const findMatchingNotification = (
  clickedNotification: EventDetail,
  storedNotifications: FirebaseMessagingTypes.RemoteMessage[]
) => {
  const matches = storedNotifications.filter((notif) => {
    return (
      notif.notification?.title === clickedNotification.notification?.title &&
      notif.notification?.body === clickedNotification.notification?.body
    )
  })
  return matches.length > 0 ? matches[matches.length - 1] : undefined
}

export const pickImage = async (): Promise<DocumentPickerResponse> => {
  const [res] = await pick({
    type: [types.images],
    presentationStyle: 'fullScreen',
  })
  return res
}
export const pickDocument = async (): Promise<DocumentPickerResponse> => {
  const [res] = await pick({
    type: [types.pdf, types.doc, types.docx, types.images],
    presentationStyle: 'fullScreen',
  })
  return res
}

export const generateFilterPayload = (activeTag: TagType, section: Section) => {
  const isValidTag = (type: string) =>
    activeTag?.value &&
    activeTag?.value.length > 0 &&
    activeTag.type === type &&
    section.settings?.filterType === 'page'

  const payload: Record<string, any> = {}
  if (isValidTag('category')) {
    payload.category = [activeTag?.value]
  } else if (section.filters.category) {
    payload.category = section.filters.category
  }

  if (isValidTag('activity')) {
    payload.activity = [activeTag?.value]
  } else if (section.filters.activity) {
    payload.activity = section.filters.activity
  }

  if (isValidTag('subCategory')) {
    payload.subCategory = [activeTag?.value]
  } else if (section.filters.subCategory) {
    payload.subCategory = section.filters.subCategory
  }

  return payload
}

export const LIMIT_FILE_SIZE =
  typeof Config?.MAX_FILE_SIZE_MB !== 'string'
    ? parseInt(Config.MAX_FILE_SIZE_MB, 10)
    : 5242880

export const isFileTooLarge = (response: ImagePickerResponse) => {
  const image = response?.assets?.[0]
  if (image?.fileSize && image?.fileSize > LIMIT_FILE_SIZE) {
    Toast.show({
      text1: t('common.file_too_large', { size: LIMIT_FILE_SIZE / 1024 / 1024 }),
      type: 'error',
    })
    return true
  }

  return false
}

export const exit = (navigation: any) => {
  if (navigation.canGoBack()) {
    navigation.goBack()
  } else {
    Alert.alert(
      'Quitter',
      'Voulez-vous vraiment quitter ?',
      [
        {
          text: 'Annuler',
          style: 'cancel',
        },
        {
          text: 'Quitter',
          onPress: () => BackHandler.exitApp(),
        },
      ],
      { cancelable: false }
    )
  }
}
