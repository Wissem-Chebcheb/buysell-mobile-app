import React, { useState } from 'react'
import { View } from 'react-native'
import { Dialog, Portal, Button, Text } from 'react-native-paper'
import { CircleHelp } from 'lucide-react-native' // selon ta lib d’icônes
import colors from '@config/colors'
import { t } from 'i18next'
import fonts from '@config/fonts'
export default function RejectReasonDialog({ text }: { text: string }) {
  const [visible, setVisible] = useState(false)

  const showDialog = () => setVisible(true)
  const hideDialog = () => setVisible(false)

  return (
    <View>
      <CircleHelp onPress={showDialog} size={24} color={colors.notificationColor} />
      <Portal>
        <Dialog style={{ backgroundColor: '#fff' }} visible={visible} onDismiss={hideDialog}>
          <Dialog.Title
            style={{ color: colors.cold_red, fontFamily: fonts.Inter_Medium, fontSize: 18 }}
          >
            {t('common.rejectReason')}
          </Dialog.Title>
          <Dialog.Content>
            <Text style={{ color: colors.goodBlack }}>{text}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button textColor={colors.goodBlack} onPress={hideDialog}>
              {t('common.close')}
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  )
}
