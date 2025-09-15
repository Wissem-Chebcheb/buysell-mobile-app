import React, { RefObject } from 'react'
import { ScrollView, StyleSheet, TextInput, View, TouchableOpacity } from 'react-native'
import { Flag, LucideProps, Pencil, Trash2 } from 'lucide-react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import AlertDeleteComment from './AlertDeleteComment'
import { CommentItemProps } from '@Types/global.types'
import Toast from 'react-native-toast-message'
import { t } from 'i18next'
import CustomBottomSheet from '@components/CustomBottomSheet'
import BottomSheet from '@gorhom/bottom-sheet'
const ItemAction = ({
  Icon,
  onPress,
  text,
}: {
  Icon: React.ComponentType<LucideProps>
  onPress: any
  text: string
}) => (
  <TouchableOpacity onPress={onPress} style={styles.itemList}>
    <Icon color={colors.goodBlack} style={{ marginRight: 20 }} />
    <Body.B16 text={text} color={colors.goodBlack} />
  </TouchableOpacity>
)
const CommentMenu = ({
  bottomSheetRef,
  snapPoints,
  onDelete,
  deleteLoading,
  alertVisible,
  showAlert,
  hideAlert,
  setReplyEdit,
  handleFlagComment,
  isCreator,
  actionComment,
  commentInputRef,
  isSeller,
  scrollViewRef,
}: {
  bottomSheetRef: RefObject<BottomSheet>
  snapPoints: any
  onDelete: any
  deleteLoading: boolean
  alertVisible: boolean
  showAlert: () => void
  hideAlert: () => void
  setReplyEdit: any
  handleFlagComment: () => void
  isCreator?: boolean
  actionComment: CommentItemProps | undefined
  commentInputRef?: RefObject<TextInput>
  isSeller?: boolean
  scrollViewRef: RefObject<ScrollView>
}) => {
  const handleEdit = () => {
    setReplyEdit(true)
    bottomSheetRef.current?.close()
    setTimeout(() => {
      commentInputRef?.current?.focus()
    }, 500)
  }
  const handleDelete = () => {
    if (actionComment?.reply && !isSeller) {
      hideAlert()
      Toast.show({
        type: 'error',
        text1: t('client.error_response'),
        visibilityTime: 4000,
      })
    } else {
      onDelete()
      setTimeout(() => {
        scrollViewRef?.current?.scrollTo({ y: 500, animated: true })
      }, 500)
    }
  }
  return (
    <CustomBottomSheet
      bottomSheetRef={bottomSheetRef}
      snapPoints={!isCreator ? ['15%'] : snapPoints}
    >
      <View
        style={{
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 20,
          width: '100%',
          flex: 1,

          paddingHorizontal: 20,
        }}
      >
        <ItemAction
          text={t('alerts.flag_reply_title')}
          Icon={Flag}
          onPress={handleFlagComment}
        />
        {isCreator && (
          <ItemAction text={t('alerts.edit_reply_title')} Icon={Pencil} onPress={handleEdit} />
        )}
        {isCreator && (
          <ItemAction
            text={t('alerts.delete_reply_title')}
            Icon={Trash2}
            onPress={showAlert}
          />
        )}
      </View>
      <AlertDeleteComment
        onDelete={handleDelete}
        visible={alertVisible}
        deleteLoading={deleteLoading}
        onCancel={hideAlert}
      />
    </CustomBottomSheet>
  )
}

export default CommentMenu

const styles = StyleSheet.create({
  itemList: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
})
