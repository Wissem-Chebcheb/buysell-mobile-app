import React from 'react'
import styles from '../style'
import { View } from 'react-native'
import AppText from '@components/basic/app_text'
import { t } from 'i18next'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import { ActionsProps } from '../data/actions'

const HeaderAction = () => (
  <View style={styles.headerAction}>
    <AppText
      style={{ width: '95%', textAlign: 'center', fontSize: 16 }}
      text={t('seller_orders.action_btn')}
      fontWeight="Bold"
    />
  </View>
)
const BottomAction = ({
  action,
  ordersSelected,
}: {
  action: ActionsProps
  ordersSelected: number
}) => {
  return (
    <View style={styles.bottomSection}>
      <HeaderAction />

      {action?.btn2 && (
        <AppButton
          disabled={ordersSelected === 0}
          text={action.btn2.title}
          onPress={action.btn2.press}
          textStyle={{ color: colors.notificationColor, fontSize: 16 }}
          style={styles.btnReject}
        />
      )}
      {action?.btn1 && action?.btn3 ? (
        <AppButton
          disabled={ordersSelected === 0}
          text={action.btn1.title}
          onPress={action.btn1.press}
          textStyle={{ color: colors.mainColor, fontSize: 16 }}
          style={styles.btnPrimary}
        />
      ) : (
        action?.btn1 && (
          <PrimaryButton
            disabled={ordersSelected === 0}
            textStyle={{ fontSize: 16 }}
            text={action.btn1.title}
            onPress={action.btn1.press}
          />
        )
      )}
      {action?.btn3 && (
        <AppButton
          disabled={ordersSelected === 0}
          text={action.btn3.title}
          onPress={action.btn3.press}
          textStyle={{ color: colors.mainColor, fontSize: 16 }}
          style={styles.btnPrimary}
        />
      )}
    </View>
  )
}

export default BottomAction
