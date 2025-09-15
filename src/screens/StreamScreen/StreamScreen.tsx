import React, { FC } from 'react'
import { Text, View } from 'react-native'
import { useStreamScreenPresenter } from './StreamScreen.Presenter'
import Reels from './components/Reels'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { MainStackParamList } from '@Types/global.types'
import { RouteProp } from '@react-navigation/native'
import SkelotonVedio from './components/SkelotonVedio'
import ReelComments from './components/ReelComments'
import BottomGuest from '@components/BottomGuest/BottomGuest'
import { FlagBottomSheet } from '@components/FlagBottomSheet/FlagBottomSheet'
import { hp, wp } from '@utils/constants'
import { CircleAlert, VideoOff } from 'lucide-react-native'
import colors from '@config/colors'
import Body from '@components/Text/Body'
import { t } from 'i18next'
export type StreamScreenNavigationProp = NativeStackScreenProps<MainStackParamList, 'Stream'>
export type streamScreenRouteProp = RouteProp<MainStackParamList, 'Stream'>
export type Props = {
  navigation: StreamScreenNavigationProp['navigation']
  route: streamScreenRouteProp
}
const StreamScreen: FC<Props> = ({ navigation, route }) => {
  const {
    loggedin,
    reels,
    isLoading,
    isFetching,
    currentIndex,
    handleChangeIndexValue,
    refreshScreen,
    userData,
    bottomSheetRefComments,
    closeModalComment,
    openModalComment,
    videoId,
    refreshComments,
    comments,
    loadMoreComment,
    setComments,
    bottomSheetGuest,
    openModalFlag,
    flagsnapPoints,
    FlagbottomSheetRef,
    checked,
    setChecked,
    countComments,
    loadMore,
    handleScroll,
    viewHeight,
    videoRef,
    loadingMore,
    setData,
  } = useStreamScreenPresenter({ route, navigation })
  if ((isLoading || isFetching) && !loadingMore) {
    return <SkelotonVedio />
  }

  if (!isLoading && reels.length === 0) {
    return (
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          flexGrow: 1,
          height: '100%',
          paddingHorizontal: wp(10),
        }}
      >
        <View
          style={{
            flexDirection: 'column',
            gap: 5,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <VideoOff color={colors.mainColor} size={hp(10)} />
          <Text
            style={{ fontSize: 18, color: colors.goodDark, fontWeight: '600', marginTop: 12 }}
          >
            {t('stream.empty_title')}
          </Text>
          <Text style={{ fontSize: 14, color: '#666', textAlign: 'center', marginTop: 4 }}>
            {t('stream.empty_subtitle')}
          </Text>
        </View>
      </View>
    )
  }
  return reels?.length > 0 ? (
    <>
      <Reels
        loggedin={loggedin}
        data={reels}
        currentIndex={currentIndex}
        handleChangeIndexValue={handleChangeIndexValue}
        isLoading={isLoading}
        refresh={refreshScreen}
        navigation={navigation}
        userData={userData}
        handleScroll={handleScroll}
        bottomSheetGuest={bottomSheetGuest}
        countComments={countComments}
        openModalComment={openModalComment}
        loadMore={loadMore}
        viewHeight={viewHeight}
        loadingMore={loadingMore}
      />
      <ReelComments
        countComments={reels?.[currentIndex]?.commentCount || 0}
        openModalFlag={openModalFlag}
        isFetchingComments={isFetching}
        isLoadingComments={isLoading}
        userData={userData}
        bottomSheetRef={bottomSheetRefComments}
        closeModal={closeModalComment}
        videoId={videoRef}
        refetch={refreshComments}
        data={comments}
        loadMore={loadMoreComment}
        setComments={setComments}
        bottomSheetGuest={bottomSheetGuest}
        setData={setData}
      />
      <BottomGuest
        snapPoints={['40%']}
        bottomSheetRef={bottomSheetGuest}
        navigation={navigation}
      />
      <FlagBottomSheet
        bottomSheetRef={FlagbottomSheetRef}
        checked={checked}
        setChecked={setChecked}
        snapPoints={flagsnapPoints}
      />
    </>
  ) : (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        flexGrow: 1,
        height: '100%',
        paddingHorizontal: wp(10),
      }}
    >
      <View
        style={{
          flexDirection: 'column',
          gap: 20,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <CircleAlert color={colors.mainColor} size={hp(10)} />
        <Body.B12 text={t('stream.error')} textAlign="center" />
      </View>
    </View>
  )
}

export default StreamScreen
