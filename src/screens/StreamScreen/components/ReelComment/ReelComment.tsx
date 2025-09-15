import Body from '@components/Text/Body'
import colors from '@config/colors'
import { useGetReelCommentsQuery } from '@services/redux/features/stream/streamApi'
import { wp } from '@utils/constants'
import { formatTimeAgo } from '@utils/general'
import i18next, { t } from 'i18next'
import { Flag } from 'lucide-react-native'
import React, { FC, useEffect, useState } from 'react'
import { ActivityIndicator, Pressable, StyleSheet, TouchableOpacity, View } from 'react-native'
import ListComments from '../ListComments/ListComments'
import ReelCommentMenu from '../ReelCommentMenu'

export interface CommentItem {
  userName: string
  content: string
  createdAt: string
  id: string
  replyCount: number
  commentChild?: CommentItem
  parent_comment_id?: string
  userId: string
  parentCommentId: string
}

interface Props extends CommentItem {
  handleCommentToReply: (comment: CommentItem) => void
  videoId: string
  setCommentChild: React.Dispatch<React.SetStateAction<CommentItem | undefined>>
  isChild?: boolean
  openModalFlag: (commentId: string) => void
  userId?: string
  userCurrent?: string
  handleEditComment: ({ id, content }: { id: string; content: string }) => void
  openModalDelete: (id: string, parent: string) => void
}
const ReelComment: FC<Props> = ({
  handleCommentToReply,
  content,
  createdAt,
  id,
  userName,
  replyCount,
  videoId,
  commentChild,
  setCommentChild,
  isChild,
  openModalFlag,
  userId,
  userCurrent,
  handleEditComment,
  openModalDelete,
  parentCommentId,
}) => {
  const [commentId, setCommentId] = useState<string | undefined>()
  const [page, setPage] = useState(1)
  const [replyCountComment, setReplyCountComment] = useState(replyCount)
  const { data, isLoading, isFetching, refetch, isUninitialized } = useGetReelCommentsQuery(
    { limit: 5, page: page, videoId, commentId },
    { skip: !commentId }
  )
  const [comments, setComments] = useState([])
  const handleComment = (id: string) => {
    setComments([])
    if (commentId) {
      if (commentChild?.parent_comment_id === id) {
        setCommentChild(undefined)
      }

      setPage(1)
      setCommentId(undefined)
      return
    }
    setCommentId(id)
  }
  useEffect(() => {
    if (commentChild?.parent_comment_id === id) {
      setPage(1)
      // comments.length === 0 && setReplyCountComment((prev) => prev + 1)
      setComments([])
      setCommentChild(undefined)
      if (!isUninitialized) {
        refetch()
      }
    }
    // }
    if (data?.data && !isLoading && !isFetching) {
      setComments((prevComments) => (page === 1 ? data.data : [...prevComments, ...data.data]))
    }
  }, [data, page, commentChild, isUninitialized])
  const loadMore = () => {
    if (!isFetching && !isLoading && data?.meta?.pageCount && page < data?.meta?.pageCount) {
      setPage((prevPage) => prevPage + 1)
    }
  }
  const isLangAr = i18next.language === 'ar'

  return (
    <View style={styles.section}>
      <View
        style={{
          flexDirection: !isLangAr ? 'row' : 'row-reverse',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: isChild ? wp(85) : wp(90),
        }}
      >
        <Body.B12 fontWeight="SemiBold" color={colors.dark} text={userName} />
        {!isChild && userCurrent !== userId && (
          <Pressable style={styles.badge} onPress={() => openModalFlag(id)}>
            <Flag size={20} color={colors.dividerColor} fill={'none'} />
          </Pressable>
        )}
        {userCurrent === userId && (
          <ReelCommentMenu
            onEdit={() => handleEditComment({ id, content })}
            onDelete={() => openModalDelete(id, parentCommentId)}
            replyCount={replyCount}
          />
        )}
      </View>
      <View style={{ width: wp(85) }}>
        <Body.B14 textAlign={isLangAr ? 'right' : 'left'} color={colors.dark} text={content} />
      </View>
      <View
        style={[
          styles.bottomComment,
          {
            flexDirection: isLangAr ? 'row-reverse' : 'row',
            justifyContent: 'flex-start',
            width: wp(85),
          },
        ]}
      >
        {(() => {
          const now = new Date()
          const givenDate = new Date(createdAt)
          const diffInSeconds = Math.floor((now.getTime() - givenDate.getTime()) / 1000)
          return diffInSeconds < 5 ? (
            <ActivityIndicator size="small" color={colors.dark} />
          ) : (
            <Body.B12 text={formatTimeAgo(createdAt, i18next.language)} color={colors.dark} />
          )
        })()}
        {!isChild && (
          <TouchableOpacity
            onPress={() =>
              handleCommentToReply({ content, createdAt, id, userName, replyCount })
            }
          >
            <Body.B12 text={t('common.reply')} color={colors.dark} />
          </TouchableOpacity>
        )}
      </View>
      {replyCountComment !== 0 && (
        <View style={{ flex: 1 }}>
          {!commentId && (
            <TouchableOpacity onPress={() => handleComment(id)} style={styles.replySection}>
              <Body.B12
                textAlign="center"
                color={colors.goodBlack}
                text={`${t('stream.see')} ${replyCountComment} ${replyCountComment === 1 ? t('stream.answer') : t('stream.answers')}`}
              />
            </TouchableOpacity>
          )}
          {isLoading || isFetching ? (
            <View
              style={{
                marginTop: 10,
                width: '100%',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ActivityIndicator color={colors.mainColor} />
            </View>
          ) : (
            data?.data.length > 0 &&
            commentId && (
              <ListComments
                isChild
                data={comments}
                isLoading={isLoading}
                isFetching={isFetching}
                videoId={videoId}
                loadMore={() => {}}
                userCurrent={userCurrent}
                handleEditComment={handleEditComment}
                openModalDelete={openModalDelete}
              />
            )
          )}
          {commentId &&
            !isLoading &&
            !isFetching &&
            (page < data?.meta?.pageCount ? (
              <TouchableOpacity onPress={loadMore} style={styles.replySection}>
                <Body.B12
                  textAlign="center"
                  color={colors.goodBlack}
                  text={t('stream.show_others')}
                />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={() => handleComment(id)} style={styles.replySection}>
                <Body.B12
                  textAlign="center"
                  color={colors.goodBlack}
                  text={t('stream.hoide_answers')}
                />
              </TouchableOpacity>
            ))}
        </View>
      )}
    </View>
  )
}
const styles = StyleSheet.create({
  section: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    gap: 4,
  },
  bottomComment: {
    gap: 10,
  },
  replySection: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  badge: {
    backgroundColor: colors.white,
    borderRadius: 999,
    borderColor: colors.tagBorders,
    padding: 7,
    borderWidth: 1,
  },
})
export default ReelComment
