import colors from '@config/colors'
import notifee, { AndroidImportance } from '@notifee/react-native'
import { t } from 'i18next'
import { Platform } from 'react-native'
const createChannel = async () => {
  await notifee.createChannel({
    id: 'default-channel-id',
    name: 'Default Channel',
    importance: AndroidImportance.HIGH,
  })
}
export const requestPermissionsNotify = async () => {
  if (Platform.OS === 'android') {
    await notifee.requestPermission()
  }
}
export const showNotification = async (
  title: string | undefined,
  body: string | undefined
) => {
  await createChannel()
  await notifee.displayNotification({
    title: title,
    body: body,
    android: {
      channelId: 'default-channel-id',
      smallIcon: 'ic_launcher',
    },
  })
}
export const showCodeAuth = async (title: string | undefined, body: string | undefined) => {
  await createChannel()
  await notifee.displayNotification({
    title: title,
    body: body,
    android: {
      channelId: 'default-channel-id',
      smallIcon: 'ic_launcher',
      color: colors.mainColor,
      actions: [
        {
          title: t('common.copy_code'),
          pressAction: {
            id: 'copy-code',
          },
        },
      ],
    },
  })
}
export const showUploadNotification = async () => {
  await createChannel()
  await notifee.displayNotification({
    id: 'video',
    title: t('stream.upload_video'),
    body: t(`stream.in_progress`),
    android: {
      channelId: 'default-channel-id',
      progress: {
        // max: 100,
        // current: progress,
        indeterminate: true, // Désactiver l'animation de progression infinie
      },
      ongoing: true, // Empêche l'utilisateur de fermer la notif
    },
  })
}
