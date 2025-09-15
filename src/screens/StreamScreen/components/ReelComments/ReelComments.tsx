import AlertDeleteComment from '@components/CommentMenu/AlertDeleteComment'
import CustomBottomSheet from '@components/CustomBottomSheet'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import BottomSheet from '@gorhom/bottom-sheet'
import {
  useCreateVideoCommentMutation,
  usePatchVideoCommentMutation,
  useRemoveCommentMutation,
} from '@services/redux/features/stream/streamApi'
import { useAppSelector } from '@services/redux/hooks'
import { UserRes } from '@Types/auth.types'
import { ReelProps } from '@Types/global.types'
import { wp } from '@utils/constants'
import { logError } from '@utils/firebase'
import { checkAuthAndRedirect } from '@utils/general'
import i18next, { t } from 'i18next'
import { ArrowUp, X } from 'lucide-react-native'
import React, { FC, useRef, useState } from 'react'
import {
  ActivityIndicator,
  Keyboard,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native'
import { Avatar } from 'react-native-paper'
import Toast from 'react-native-toast-message'
import ListComments from '../ListComments/ListComments'
import { CommentItem } from '../ReelComment/ReelComment'

interface Props {
  bottomSheetRef: React.RefObject<BottomSheet>
  bottomSheetGuest: React.RefObject<BottomSheet>
  closeModal: () => void
  userData: UserRes['user']
  videoId: string
  refetch: () => void
  loadMore: () => void
  data: CommentItem[]
  isLoadingComments: boolean
  isFetchingComments: boolean
  setComments: React.Dispatch<React.SetStateAction<CommentItem[]>>
  openModalFlag: (commentId: string) => void
  countComments: number
  setData: React.Dispatch<React.SetStateAction<ReelProps[]>>
}
// const emojis = ['🔥', '💪', '❤️', '💯', '😂', '😍', '👏', '🤔']
const ReelComments: FC<Props> = ({
  bottomSheetRef,
  closeModal,
  userData,
  videoId,
  data,
  loadMore,
  isFetchingComments,
  isLoadingComments,
  setComments,
  openModalFlag,
  bottomSheetGuest,
  countComments,
  refetch,
  setData,
}) => {
  const { loggedin } = useAppSelector((state) => state.auth)
  const [comment, setComment] = useState<string>('')
  const [commentToReply, setCommentToReply] = useState<CommentItem | null>(null)
  const [isDisabled, setDisabled] = useState<boolean>(true)
  const [createVideoComment, { isLoading }] = useCreateVideoCommentMutation()
  const [modalDelete, setModalDelete] = useState<boolean | string>(false)
  const [refetchChildComments, setRefetchChildComments] = useState('')
  const [patchVideoComment, { isLoading: loadingUpdateComment }] =
    usePatchVideoCommentMutation()
  const inputRef = useRef<BottomSheetTextInput>(null)
  const [commentChild, setCommentChild] = useState<CommentItem>()
  const [modeEdit, setModeEdit] = useState<null | string>(null)

  const getAvatarName = () => {
    return `${userData?.lastName?.[0]}${userData?.firstName?.[0]}`
  }
  const openModalDelete = (id: string, parent: string) => {
    setModalDelete(id)
    setRefetchChildComments(parent)
  }

  const handleEditComment = ({ id, content }: { id: string; content: string }) => {
    setModeEdit(id)
    setComment(content)
  }
  const [removeComment, { isLoading: isLoadingRemoveComment }] = useRemoveCommentMutation()
  const handleDeleteComment = async () => {
    await removeComment({ id: modalDelete, videoId }).unwrap()
    setComments((prev) => prev.filter((comment) => comment.id !== modalDelete))
    const deletedComment = comments.find((c) => c.id === modalDelete)
    if (deletedComment && !deletedComment.parent_comment_id) {
      setData((prev) =>
        prev.map((video) =>
          video.videoId === videoId
            ? { ...video, commentCount: Math.max(0, video.commentCount - 1) }
            : video
        )
      )
    }

    setModalDelete(undefined)
    setCommentChild({ parent_comment_id: refetchChildComments })
    setRefetchChildComments(null)
    Toast.show({
      type: 'success',
      text1: t('alerts.comment_delete'),
      visibilityTime: 4000,
    })
  }
  const handleChangeComment = (text: string) => {
    const value = text.trimStart().trim()
    setDisabled(value.length === 0)
    setComment(text)
  }
  const onSubmit = async () => {
    setCommentChild(null)
    try {
      const data = !modeEdit
        ? await createVideoComment({
            content: comment,
            videoId,
            parentCommentId: commentToReply?.id ?? undefined,
          }).unwrap()
        : await patchVideoComment({ content: comment, id: modeEdit, videoId }).unwrap()
      if (modeEdit) {
        Toast.show({
          type: 'success',
          text1: t('alerts.comment_update'),
          visibilityTime: 4000,
        })
      }
      refetch()
      Keyboard.dismiss()
      setCommentToReply(null)
      setModeEdit(null)
      if (!data) return

      const newComment = {
        ...data,
        replyCount: 0,
        userName: `${data?.user_firstname} ${data?.user_lastname}`,
        createdAt: data?.createdAt || new Date().toISOString(),
      }
      setCommentChild(newComment)
      if (!modeEdit && !data.parent_comment_id) {
        setComments((prev) => [newComment, ...prev])
        setData((prev) =>
          prev.map((video) =>
            video.videoId === videoId
              ? { ...video, commentCount: video.commentCount + 1 }
              : video
          )
        )
      } else {
        setComments((prev) =>
          prev.map((comment) => {
            return comment.id === data.id ? { ...comment, content: data.content } : comment
          })
        )
      }

      setComment('')
    } catch (error) {
      logError(error)
      Toast.show({
        type: 'error',
        text1: t('common.error'),
        visibilityTime: 4000,
      })
    }
  }
  const handleCommentToReply = (comment: CommentItem) => {
    const isAuth = checkAuthAndRedirect(bottomSheetGuest, loggedin)
    if (!isAuth) return
    setCommentToReply(comment)
  }
  const [isFocus, setIsFocus] = useState(false)
  const handlePlaceHolderTextInput = () => {
    if ((commentToReply && !isFocus) || (modeEdit && !isFocus)) {
      inputRef.current?.focus()
      setIsFocus(true)
    }
    if (commentToReply) return `${t('stream.replyTo')} ${commentToReply.userName}`
    if (modeEdit) return t('stream.edit_comment')
    return t('stream.add_comment')
  }

  const onBlur = () => {
    setComment(comment.trimStart().trim())
  }

  const deleteCommentToReply = () => {
    setCommentToReply(null)
    setIsFocus(false)
    setModeEdit(null)
  }
  return (
    <CustomBottomSheet
      bottomSheetRef={bottomSheetRef}
      closeModal={closeModal}
      style={{ flex: 1 }}
      snapPoints={['90%']}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'center', position: 'relative' }}>
        <TouchableOpacity
          style={{ top: 0, position: 'absolute', right: 20 }}
          onPress={closeModal}
        >
          <X size={20} color={colors.goodDark} />
        </TouchableOpacity>
        <Body.B14
          fontFamily="Inter"
          text={`${countComments} ${t('stream.comments')}`}
          fontWeight="SemiBold"
        />
      </View>
      <ListComments
        userCurrent={userData?.uid}
        videoId={videoId}
        isFetching={isFetchingComments}
        isLoading={isLoadingComments}
        loadMore={loadMore}
        handleCommentToReply={handleCommentToReply}
        data={data}
        handleEditComment={handleEditComment}
        openModalDelete={openModalDelete}
        commentChild={commentChild}
        openModalFlag={openModalFlag}
        setCommentChild={setCommentChild}
      />

      {loggedin && (
        <>
          {(commentToReply || modeEdit) && (
            <View style={styles.replaySection}>
              <Body.B12 text={handlePlaceHolderTextInput()} color={colors.white} />
              <TouchableOpacity onPress={deleteCommentToReply}>
                <X size={22} color={colors.white} />
              </TouchableOpacity>
            </View>
          )}
          {/* <View style={styles.emojiContainer}>
            {emojis.map((emoji, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleChangeComment(comment + emoji)}
              >
                <Text style={styles.emoji}>{emoji}</Text>
              </TouchableOpacity>
            ))}
          </View> */}
          <View
            style={{
              flexDirection: i18next.language !== 'ar' ? 'row' : 'row-reverse',
              paddingHorizontal: 20,
              paddingVertical: 10,
              alignItems: 'center',
              gap: wp(2),
            }}
          >
            <Avatar.Text
              style={{ backgroundColor: colors.purpleColor }}
              label={getAvatarName()}
              size={30}
            />
            <View
              style={[
                styles.bottomSection,
                { flexDirection: i18next.language !== 'ar' ? 'row' : 'row-reverse' },
              ]}
            >
              <TextInput
                ref={inputRef}
                style={{ color: colors.goodBlack, width: '80%', height: 50 }}
                placeholder={handlePlaceHolderTextInput()}
                placeholderTextColor={colors.inputPlaceHolder}
                value={comment}
                onBlur={onBlur}
                onChangeText={handleChangeComment}
              />
              <TouchableOpacity
                onPress={async () => await onSubmit()}
                disabled={isDisabled || isLoading}
                style={[
                  styles.btnPrimary,
                  { backgroundColor: !isDisabled ? colors.mainColor : colors.disabled },
                ]}
              >
                {!isLoading ? (
                  <ArrowUp size={22} color={colors.white} />
                ) : (
                  <ActivityIndicator color={colors.white} />
                )}
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
      <AlertDeleteComment
        onDelete={handleDeleteComment}
        visible={modalDelete ? true : false}
        deleteLoading={isLoadingRemoveComment}
        onCancel={() => setModalDelete(false)}
      />
    </CustomBottomSheet>
  )
}
const styles = StyleSheet.create({
  btnPrimary: {
    width: 50,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',

    padding: 15,
    borderRadius: 25,
  },
  bottomSection: {
    backgroundColor: colors.tagBorders,
    borderRadius: 35,
    width: '90%',
    paddingHorizontal: 20,
    borderWidth: 0,
    borderColor: 'black',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  emojiContainer: {
    flexDirection: 'row',
    marginVertical: 10,
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 24,
    marginHorizontal: 5,
  },

  replaySection: {
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.mainColor,
    justifyContent: 'space-between',
  },
})
export default ReelComments
