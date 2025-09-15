/* eslint-disable @typescript-eslint/no-explicit-any */
import AppTextInput from '@components/basic/inputs/app_text_input'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import fonts from '@config/fonts'
import { useReplyReviewMutation } from '@services/redux/features/review/reviewApi'
import { CommentItemProps } from '@Types/global.types'
import { t } from 'i18next'
import { Building2, EllipsisVertical, Flag } from 'lucide-react-native'
import { ReactNode, useEffect, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { ActivityIndicator } from 'react-native-paper'
import { Rating } from 'react-native-ratings'
import Toast from 'react-native-toast-message'
import styles from './style'
interface SectionProps {
  handleFlagComment: (commmentId: string) => void
  handleActionMenu: () => void
  updatedClient?: boolean
  isCreator?: boolean
  message: string
  children: ReactNode
  text: string
  rating: number
  ratingColor: string
  date: string
  id?: string
}
const Section = ({
  children,
  updatedClient,
  isCreator,
  message,
  handleActionMenu,
  handleFlagComment,
  text,
  rating,
  ratingColor,
  date,
  id,
}: SectionProps) => (
  <View style={[styles.commentContainer]}>
    <View style={styles.badgeContainer}>
      <Body.B12 text={text} fontWeight={'SemiBold'} />

      {isCreator ? (
        <TouchableOpacity onPress={handleActionMenu}>
          <EllipsisVertical color={colors.disabled} size={22} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.badge} onPress={() => handleFlagComment(id ?? '')}>
          <Flag size={18} color={colors.inputPlaceHolder} />
        </TouchableOpacity>
      )}
    </View>
    <View style={styles.ratingContainer}>
      <Rating
        startingValue={rating}
        ratingCount={5}
        imageSize={18}
        ratingColor={ratingColor}
        type="custom"
        tintColor={colors.white}
        ratingBackgroundColor={colors.disabled}
        readonly={true}
      />

      {(() => {
        const displayDate = date && date !== 'Invalid date' && !date.toLowerCase().includes('nan') && !date.toLowerCase().includes('invalid') && !isNaN(Date.parse(date)) ? date : t('common.just_now')
        return displayDate === t('common.just_now') ? (
          <ActivityIndicator size="small" color={colors.disabled} />
        ) : (
          <Body.B12 text={displayDate} color={colors.disabled} />
        )
      })()}
    </View>

    <Text>
      <Body.B12 text={message} style={{ marginRight: 10 }} color={colors.drak} />
      {updatedClient && (
        <Body.B10
          text={`(${t('common.edited')})`}
          style={{ fontStyle: 'italic', fontWeight: 600 }}
          color={colors.goodDark}
        />
      )}
    </Text>
    <View style={{ gap: 10 }}>{children}</View>
  </View>
)
const CommentItem = ({
  id,
  name,
  message,
  date,
  title,
  reply,
  rating,
  picture,
  isSeller = false,
  setPage,
  refetchPage,
  handleFlagComment,
  handleActionMenu,
  replyEdit,
  scrollViewRef,
  actionComment,
  refetchEdit,
  loadingUpdateReview,
  isCreator,
  updatedClient,
  updatedSeller,
}: CommentItemProps) => {
  const getRatingColor = (rating: number) => {
    if (rating < 2) {
      return colors.notificationColor
    } else if (rating <= 3) {
      return '#F4A91F'
    } else if (rating < 4) {
      return colors.goodGreen
    } else {
      return colors.primary
    }
  }
  const ratingColor = getRatingColor(rating)
  const [replyReviewMutation, { isLoading: replyReviewLoading }] = useReplyReviewMutation()
  const [replyText, setReplyText] = useState()
  const inputRef = useRef<TextInput>(null)
  const { handleSubmit, control, reset, setValue } = useForm({})
  useEffect(() => {
    setReplyText(reply)
    if (replyEdit && actionComment?.id === id) {
      inputRef.current?.focus()
      setValue('reply', reply)
    }
  }, [reply, replyEdit])

  const onSubmit = async (data: any) => {
    if (!id) return
    const result = await replyReviewMutation({ id, reply: data.reply })
    if (result) {
      if (replyEdit && actionComment?.id === id) {
        refetchEdit()
      }
      setPage(1)
      refetchPage?.()
      setReplyText(data.reply)
      reset()
      setTimeout(() => {
        scrollViewRef?.current?.scrollTo({ y: 500, animated: true })
      }, 500)
    } else {
      Toast.show({
        type: 'error',
        text1: t('common.error'),
        visibilityTime: 4000,
      })
    }
  }

  const isLoading = replyReviewLoading || (loadingUpdateReview && actionComment?.id === id)
  if (isLoading) {
    return (
      <View>
        <ActivityIndicator size={14} color={colors.primary} />
      </View>
    )
  }
  if (replyText && actionComment?.id !== id) {
    return (
      <Section
        id={id}
        date={date && date !== 'Invalid date' && !date.toLowerCase().includes('nan') && !date.toLowerCase().includes('invalid') && !isNaN(Date.parse(date)) ? date : t('common.just_now')}
        handleActionMenu={handleActionMenu}
        handleFlagComment={handleFlagComment}
        isCreator={isCreator}
        message={message}
        rating={rating}
        ratingColor={ratingColor}
        text={name}
        updatedClient={updatedClient}
      >
        <View>
          <View style={styles.replyCommentContainer}>
            <View style={styles.headerComment}>
              <View style={styles.companyNameContainer}>
                <Building2 size={14} color={colors.goodBlue} />
                <Body.B10 text={title} color={colors.goodBlue} />
              </View>
            </View>
            <Text>
              <Body.B12 text={replyText} color={colors.drak} />
              {updatedSeller && (
                <Body.B10
                  text={`(${t('common.edited')})`}
                  fontWeight={'600'}
                  style={{ fontStyle: 'italic' }}
                  color={colors.black}
                />
              )}
            </Text>
          </View>
        </View>
      </Section>
    )
  }
  return (
    <Section
      id={id}
      date={date}
      handleActionMenu={handleActionMenu}
      handleFlagComment={handleFlagComment}
      isCreator={isCreator}
      message={message}
      rating={rating}
      ratingColor={ratingColor}
      text={name}
      updatedClient={updatedClient}
    >
      {renderContent()}
    </Section>
  )

  function renderContent() {
    if (isSeller && ((replyEdit && actionComment?.id === id) || !replyText)) {
      return (
        <View>
          {replyReviewLoading ? (
            <ActivityIndicator color={colors.disabled} />
          ) : (
            <Controller
              control={control}
              render={({ field: { onChange, value } }) => (
                <AppTextInput
                  inputRef={inputRef}
                  onSubmitEditing={handleSubmit(onSubmit)}
                  icon={
                    <View style={{ backgroundColor: colors.white, borderRadius: 20 }}>
                      <Image
                        source={picture}
                        style={{ width: 28, height: 28, borderRadius: 20 }}
                      />
                    </View>
                  }
                  onChangeText={(value) => onChange(value)}
                  value={value}
                  containerStyle={{
                    width: '100%',
                    height: 40,
                    borderRadius: 20,
                    paddingHorizontal: 5,
                    backgroundColor: colors.backgroundColor,
                    borderWidth: 0,
                  }}
                  inputStyle={{
                    fontSize: 12,
                    lineHeight: 20,
                    fontWeight: '400',
                    color: colors.headerText,
                    fontFamily: fonts.Inter_Regular,
                  }}
                  inputProps={{
                    placeholder: t('common.reply'),
                    placeholderTextColor: colors.disabled,
                  }}
                />
              )}
              name="reply"
              rules={{ required: true }}
            />
          )}
        </View>
      )
    } else {
      return null
    }
  }
}

export default CommentItem
