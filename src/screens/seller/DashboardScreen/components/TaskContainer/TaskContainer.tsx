/* eslint-disable @typescript-eslint/no-explicit-any */
import { View, ActivityIndicator, TouchableOpacity } from 'react-native'
import React from 'react'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { timeAgo } from '@utils/format'
import i18next, { t } from 'i18next'
import ActionCard from '../ActionCard'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { Task } from '@Types/store.types'

const TaskContainer = ({
  taskData,
  taskIsLoading,
  navigation,
}: {
  taskData: any
  taskIsLoading: boolean
  navigation: any
}) => {
  return (
    <View style={{ backgroundColor: colors.backgroundColor, gap: 1 }}>
      <View
        style={{
          flexDirection: i18next.language == 'ar' ? 'row-reverse' : 'row',
          justifyContent: 'space-between',
          backgroundColor: colors.white,
          padding: 16,
        }}
      >
        <Body.B16 text={t('dashboard.tasks')} fontWeight={'Bold'} />
        {taskData?.length > 0 && (
          <TouchableOpacity onPress={() => navigation?.navigate('Tasks')}>
            <Body.B12
              text={t('common.see_all')}
              color={colors.purpleColor}
              fontWeight={'Bold'}
            />
          </TouchableOpacity>
        )}
      </View>
      {renderContent({ taskData, taskIsLoading, navigation })}
    </View>
  )
}

function renderContent({
  taskData,
  taskIsLoading,
  navigation,
}: {
  taskData: any
  taskIsLoading: boolean
  navigation: any
}) {
  if (taskIsLoading) {
    return (
      <View
        style={{
          backgroundColor: colors.white,
          minHeight: 100,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator color={colors.primary} />
      </View>
    )
  }

  if (taskData?.length == 0) {
    return (
      <View
        style={{
          backgroundColor: colors.white,
          minHeight: 50,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* <Body.B12 text={t('dashboard.no_tasks')} color={colors.hot_red} fontWeight={'Bold'} /> */}
      </View>
    )
  } else {
    return taskData?.map((task: Task, index: number) => (
      <Animated.View
        key={index}
        entering={FadeInDown.delay(index * 100)
          .duration(600)
          .springify()
          .damping(12)}
      >
        <ActionCard
          key={index}
          offerTitle={task?.offerTitle}
          time={timeAgo(task?.lastModified)}
          type={task?.taskStatus}
          orderId={task?.orderId}
          navigation={navigation}
        />
      </Animated.View>
    ))
  }
}

export default TaskContainer
