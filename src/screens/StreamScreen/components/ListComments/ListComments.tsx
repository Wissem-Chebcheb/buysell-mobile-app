import React, { FC } from 'react'
import { FlatList } from 'react-native-gesture-handler'
import ReelComment from '../ReelComment'
import { CommentItem } from '../ReelComment/ReelComment'
import { View } from 'react-native'
import colors from '@config/colors'
import { ActivityIndicator } from 'react-native'

interface Props {
  data: CommentItem[]
  handleCommentToReply: (comment: CommentItem) => void
  loadMore: () => void
  isLoading: boolean
  isFetching: boolean
  videoId: string
  commentChild?: CommentItem
  setCommentChild: React.Dispatch<React.SetStateAction<CommentItem | undefined>>
  isChild?: boolean
  openModalFlag: (commentId: string) => void
  userCurrent?: string
  handleEditComment: ({ id, content }: { id: string; content: string }) => void
  openModalDelete: (id: string, parent: string) => void
}

const FooterList = ({
  isLoading,
  isFetching,
}: {
  isLoading: boolean
  isFetching: boolean
}) => {
  if (isLoading || isFetching) {
    return (
      <View style={{ padding: 20 }}>
        <ActivityIndicator size="small" color={colors.mainColor} />
      </View>
    )
  } else {
    return null
  }
}
const ListComments: FC<Props> = ({
  data,
  handleCommentToReply,
  loadMore,
  isFetching,
  isLoading,
  videoId,
  commentChild,
  setCommentChild,
  isChild,
  openModalFlag,
  userCurrent,
  handleEditComment,
  openModalDelete,
}) => {
  return (
    <FlatList
      contentContainerStyle={{ padding: 20 }}
      data={data}
      onEndReached={loadMore}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={() => <View style={{ height: 10 }}></View>}
      renderItem={({ item }) => (
        <ReelComment
          handleEditComment={handleEditComment}
          userCurrent={userCurrent}
          openModalFlag={openModalFlag}
          openModalDelete={openModalDelete}
          isChild={isChild}
          setCommentChild={setCommentChild}
          commentChild={commentChild}
          videoId={videoId}
          handleCommentToReply={handleCommentToReply}
          {...item}
        />
      )}
      ListFooterComponent={() => <FooterList isFetching={isFetching} isLoading={isLoading} />}
    />
  )
}

export default ListComments
