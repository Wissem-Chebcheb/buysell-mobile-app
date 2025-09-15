import Body from '@components/Text/Body'
import colors from '@config/colors'
import { t } from 'i18next'
import { EllipsisVertical } from 'lucide-react-native'
import React, { FC } from 'react'
import { StyleSheet, View } from 'react-native'
import { Menu, MenuOption, MenuOptions, MenuTrigger } from 'react-native-popup-menu'
const optionStyles = {
  optionTouchable: {
    // underlayColor: 'red',
    activeOpacity: 40,
  },
  optionWrapper: {
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  optionText: {
    color: 'black',
  },
}
interface Props {
  onEdit: () => void
  onDelete: () => void
  replyCount: number
}
const ReelCommentMenu: FC<Props> = ({ onEdit, onDelete, replyCount }) => {
  return (
    <Menu style={{ alignItems: 'flex-end' }}>
      <MenuTrigger style={styles.menuContainer}>
        <EllipsisVertical size={20} color={colors.disabled} />
      </MenuTrigger>
      <MenuOptions
        customStyles={optionStyles}
        optionsContainerStyle={{
          marginTop: 35,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: colors.tagBorders,
        }}
      >
        <MenuOption onSelect={onEdit}>
          <Body.B14 text={t('seller_offers.edit')} />
        </MenuOption>
        <View style={{ height: 1, width: '100%', backgroundColor: colors.tagBorders }} />
        {replyCount === 0 && (
          <MenuOption onSelect={onDelete}>
            <Body.B14 color={colors.hot_red} text={t('seller_offers.remove')} />
          </MenuOption>
        )}
      </MenuOptions>
    </Menu>
  )
}

const styles = StyleSheet.create({
  menuContainer: {
    flex: 1,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderRadius: 50,
    borderColor: colors.tagBorders,
    paddingVertical: 4,
    paddingHorizontal: 5,
    alignItems: 'center',
    maxHeight: 32,
    maxWidth: 32,
  },
})
export default ReelCommentMenu
