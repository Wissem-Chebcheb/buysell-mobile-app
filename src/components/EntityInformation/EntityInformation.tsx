/* eslint-disable @typescript-eslint/no-explicit-any */
import Body from '@components/Text/Body'
import AppButton from '@components/basic/buttons/app_button'
import colors from '@config/colors'
import { MessageSquareText } from 'lucide-react-native'
import { TouchableOpacity, View, LayoutChangeEvent } from 'react-native'
import styles from './style'
import { EntityInformationProps } from '@Types/global.types'
import { SocketRoom } from '@Types/chat.types'
import { useCallback, useEffect, useRef, useState } from 'react'
import EmptyImg from '@assets/png/empty.png'
import { useLikeProductMutation } from '@services/redux/features/product/productApi'
import { Socket, io } from 'socket.io-client'
import { useAppSelector } from '@services/redux/hooks'
import Config from 'react-native-config'
import { t } from 'i18next'
import HeaderSection from './components/HeaderSection'
import InfoSection from './components/InfoSection'
import { checkAuthAndRedirect } from '@utils/general'
import { logError } from '@utils/firebase'

const EntityInformation = ({
  id,
  supplierId,
  title,
  type,
  disabled,
  info,
  time,
  isSeller = false,
  store,
  price,
  discount,
  shopName,
  totalViews = 0,
  totalLikes = 0,
  sellerType,
  Liked = false,
  navigation,
  guestBottomSheetRef,
  loggedin,
  isStoreVerified,
}: EntityInformationProps) => {
  const [showMore, setShowMore] = useState<0 | 2>(2)
  const [lineCount, setLineCount] = useState(0)
  const [isLiked, setIsLiked] = useState<boolean>(Liked)
  const [likeProductMutation, { isLoading }] = useLikeProductMutation()
  const [likes, setLikes] = useState<number>(totalLikes)
  const token = useAppSelector((state) => state.auth.tokens?.accessToken?.token)
  const socketRef = useRef<Socket | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [isCooldown, setIsCooldown] = useState(false)
  useEffect(() => {
    const socket = io(Config.BASE_URL + '/chat', {
      extraHeaders: {
        Authorization: token ?? '',
      },
    })
    socketRef.current = socket
    return () => {
      socket.disconnect()
    }
  }, [token])

  useEffect(() => {
    setIsLiked(Liked)
  }, [Liked])

  const handleTextLayout = useCallback((event: LayoutChangeEvent) => {
    const { height } = event.nativeEvent.layout
    const fontSize = 14 // Example font size
    const lineHeight = fontSize * 1.2 // Example line height (adjust as needed)

    const calculatedLines = Math.ceil(height / lineHeight)
    setLineCount(calculatedLines)
  }, [])

  const handleNewRoom = (room: SocketRoom) => {
    const getLogoUri = () => {
      if (room?.store?.profilePath) {
        return { uri: `${Config.BASE_URL}/${room.store.profilePath}` }
      } else return EmptyImg
    }

    navigation?.navigate('Discussion', {
      title: room?.store?.name,
      logo: getLogoUri(),
      room: room,
      storeId: room?.store?.id,
      seller: false,
    })
  }

  const contactSeller = async () => {
    const isAuth = checkAuthAndRedirect(guestBottomSheetRef, loggedin)
    if (!isAuth) return
    setLoading(true)
    if (!id) {
      setLoading(false)
      return
    }
    try {
      // Emit createRoom event
      await socketRef?.current?.emit('createRoom', { sellerId: id })

      // Define the event handler

      // Register the event handler once
      socketRef?.current?.off('newRoom', handleNewRoom) // Remove any previous handlers
      socketRef?.current?.on('newRoom', handleNewRoom)
      setLoading(false)
    } catch (error) {
      logError(error)
      setLoading(false)
    }
  }
  const handleLikePress = async () => {
    if (isCooldown || isLoading) return
    const previousLiked = isLiked
    const previousLikes = likes
    setIsLiked(!previousLiked)
    setLikes(previousLiked ? previousLikes - 1 : previousLikes + 1)
    setIsCooldown(true)

    try {
      if (id) {
        await likeProductMutation({ id }).unwrap()
      }
    } catch (error) {
      // Rollback si erreur
      setIsLiked(previousLiked)
      setLikes(previousLikes)
      logError(error)
    } finally {
      setTimeout(() => setIsCooldown(false), 1500)
    }
  }
  const renderSellerContact = () => (
    <View>
      <View
        style={{
          backgroundColor: colors.backgroundColor,
          height: 1,
        }}
      />
      <View style={{ paddingVertical: 10 }}>
        <Body.B12 text={t('common.phone_number')} color={colors.disabled} />
        <Body.B16 text={store ? store.phoneNumber : '-'} />
      </View>
      <View
        style={{
          backgroundColor: colors.backgroundColor,
          height: 1,
        }}
      />
      <View style={{ paddingVertical: 10 }}>
        <Body.B12 text={t('common.email_address')} color={colors.disabled} />
        <Body.B16 text={store ? store.email : '-'} />
      </View>
      <View
        style={{
          backgroundColor: colors.backgroundColor,
          height: 1,
        }}
      />
      <View style={{ paddingVertical: 10 }}>
        <Body.B12 text={t('seller_orders.Adresse')} color={colors.disabled} />
        <Body.B16
          text={store ? `${store.address?.fullAddress}, ${store.address?.wilaya?.name}` : '-'}
        />
      </View>
    </View>
  )
  const handleShowMore = () => {
    setShowMore(showMore == 2 ? 0 : 2)
  }
  return (
    <View style={styles.container}>
      <HeaderSection
        handleLikePress={handleLikePress}
        isLiked={isLiked}
        likes={likes}
        navigation={navigation}
        sellerType={sellerType}
        shopName={shopName}
        isStoreVerified={isStoreVerified}
        store={store}
        title={title}
        totalViews={totalViews}
        type={type}
        disabled={disabled || isLoading}
        price={price}
        discount={discount}
      />
      {type == 1 ? (
        <>
          <InfoSection
            handleShowMore={handleShowMore}
            handleTextLayout={handleTextLayout}
            info={info}
            lineCount={lineCount}
            showMore={showMore}
          />
          {isSeller ? (
            renderSellerContact()
          ) : (
            <>
              <Body.B14 text={`${t('common.company_desc')} ${time}`} color={colors.disabled} />
              <AppButton
                loading={loading}
                loadingColor={colors.mainColor}
                icon={
                  <MessageSquareText
                    size={20}
                    color={disabled ? colors.disabled : colors.primary}
                  />
                }
                // disabled={id == supplierId}
                text={t('common.contact_seller')}
                backgroundColor={colors.secondary}
                style={disabled ? styles.disabledButton : styles.Button}
                textStyle={disabled ? styles.disabledButtonText : styles.ButtonText}
                onPress={contactSeller}
              />
            </>
          )}
        </>
      ) : (
        <>
          <View
            style={{
              height: 1,
              backgroundColor: colors.backgroundColor,
            }}
          />
          <View style={{ gap: 15 }}>
            <Body.B12
              text={t('common.product_detail')}
              color={colors.goodBlack}
              fontWeight={'SemiBold'}
            />
            <View style={{ gap: 5 }}>
              <Body.B14
                text={info}
                numberOfLines={showMore}
                color={colors.disabled}
                onLayout={handleTextLayout}
              />
              {lineCount > 2 && (
                <TouchableOpacity onPress={() => setShowMore(showMore == 2 ? 0 : 2)}>
                  <Body.B12
                    text={showMore == 2 ? t('common.more') : t('less')}
                    fontWeight={'SemiBold'}
                    style={{ textDecorationLine: 'underline' }}
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>
        </>
      )}
    </View>
  )
}

export default EntityInformation
