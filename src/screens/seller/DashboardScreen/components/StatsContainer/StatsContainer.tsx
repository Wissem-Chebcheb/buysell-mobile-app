/* eslint-disable @typescript-eslint/no-explicit-any */
import { View, TouchableOpacity } from 'react-native'
import React from 'react'
import { formatNumber } from '@utils/format'
import i18next, { t } from 'i18next'
import colors from '@config/colors'
import Body from '@components/Text/Body'
import styles from '../../style'
import { Banknote, AlarmClockCheck, Check } from 'lucide-react-native'
import Badge from '../Badge'

const StatsContainer = ({ navigation, data }: { navigation: any; data: any }) => {
  return (
    <View style={styles.statsContainer}>
      <View
        style={{
          flexDirection: i18next.language == 'ar' ? 'row-reverse' : 'row',
          justifyContent: 'space-between',
        }}
      >
        <Body.B16 text={t('dashboard.results')} color={colors.goodBlack} fontWeight={'Bold'} />
        {/* <Body.B12 text={t('months.January')} color={colors.purpleColor} fontWeight={'Bold'} /> */}
      </View>
      <View style={{ gap: 7 }}>
        <View style={{ flexDirection: 'row' }}>
          <View style={styles.resultCard}>
            <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
              <Badge
                icon={<Banknote size={20} color={colors.white} />}
                color={colors.disabled}
              />
              <Body.B14 text={t('dashboard.income')} color={colors.disabled} />
            </View>

            <View style={{ flexDirection: 'row', gap: 5, alignItems: 'flex-end' }}>
              <Body.B24
                text={formatNumber(data?.totalSales)}
                color={colors.goodBlack}
                fontWeight={'SemiBold'}
              />
              <Body.B12 text={t('common.DA')} color={colors.disabled} />
            </View>
          </View>
        </View>
        <View style={{ flexDirection: 'row', gap: 5 }}>
          <TouchableOpacity
            style={styles.resultCard}
            onPress={() => navigation.navigate('ProductList')}
          >
            <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center' }}>
              <Badge
                icon={<AlarmClockCheck size={20} color={colors.white} />}
                color={'#FF8900'}
              />
              <Body.B14 text={t('dashboard.offers')} color={colors.disabled} />
            </View>

            <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center' }}>
              <Body.B24
                text={data?.offersAmount}
                color={colors.goodBlack}
                fontWeight={'SemiBold'}
              />
            </View>
          </TouchableOpacity>
          <View style={styles.resultCard}>
            <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center' }}>
              <Badge icon={<Check size={20} color={colors.white} />} color={colors.primary} />
              <Body.B14 text={t('dashboard.sold')} color={colors.disabled} />
            </View>

            <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center' }}>
              <Body.B24
                text={data?.completedOrders}
                color={colors.goodBlack}
                fontWeight={'SemiBold'}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  )
}

export default StatsContainer
