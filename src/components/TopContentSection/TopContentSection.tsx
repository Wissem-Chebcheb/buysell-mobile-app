import React from 'react'
import { View, FlatList } from 'react-native'
import { TopContentSectionProps } from '@Types/global.types'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { TouchableOpacity } from 'react-native-gesture-handler'
import i18next, { t } from 'i18next'
import topStyles from './style'
import CardPlaceHolder from '@screens/home_page/components/CardPlaceHolder/CardPlaceHolder'
import i18n from '@i18n/i18n.config'
export const SkeletonPlaceholderComponent = ({ isProduct }: { isProduct?: boolean }) => {
  const skeletonData = Array.from({ length: 5 }, (_, index) => index + 1)
  return (
    <View style={{ paddingHorizontal: 16 }}>
      <FlatList
        data={skeletonData}
        renderItem={() => <CardPlaceHolder isProduct={isProduct} />}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 10 }}
      />
    </View>
  )
}

const TopContentSection = ({
  title,
  data,
  renderItem,
  disabled,
  loading,
  navigation,
  navigationPath,
  selectedCategory,
  onNavigate,
  handleSeeAll,
  hideViewAll,
}: TopContentSectionProps) => {
  const styles = topStyles(i18next.language)
  return (
    data?.length > 0 &&
    !loading && (
      <View style={styles.TopContent}>
        <View style={styles.TopContentHeader}>
          <Body.B16
            color={colors.headerText}
            fontWeight={'Bold'}
            textAlign={i18n.language == 'ar' ? 'right' : 'left'}
            style={styles.TopContentHeaderText}
            text={title}
          />
          {data?.length > 0 && !hideViewAll && (
            <TouchableOpacity
              onPress={() =>
                !handleSeeAll
                  ? onNavigate
                    ? onNavigate()
                    : navigation?.navigate(navigationPath, {
                        category: selectedCategory ?? undefined,
                      })
                  : handleSeeAll()
              }
            >
              <Body.B12
                color={colors.purpleColor}
                fontWeight={'Bold'}
                style={styles.TopContentViewAllText}
                text={t('common.see_all')}
              ></Body.B12>
            </TouchableOpacity>
          )}
        </View>
        {disabled ? (
          <View style={styles.notFoundText}>
            <Body.B12 text={"Ce magasin n'a aucun produit"} />
          </View>
        ) : (
          <View style={styles.TopContentProducts}>
            {loading ? (
              <SkeletonPlaceholderComponent isProduct={title == t('home.top_products')} />
            ) : (
              <FlatList
                data={data}
                renderItem={renderItem}
                keyExtractor={(item, index) => item?.id?.toString() ?? index.toString()}
                horizontal
                inverted={i18next.language === 'ar'}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={[{ gap: 10 }, styles.centerSingleItem]}
                scrollEnabled={data?.length > 1}
                ListHeaderComponent={<View style={{ paddingRight: 5 }}></View>}
                ListFooterComponent={<View style={{ paddingLeft: 5 }}></View>}
                ListEmptyComponent={
                  <View style={styles.notFoundText}>
                    <Body.B14
                      text={''}
                      // textAlign="center"
                      // color={colors.notificationColor}
                      // fontWeight={'Medium'}
                    />
                  </View>
                }
              />
            )}
          </View>
        )}
      </View>
    )
  )
}

export default TopContentSection
