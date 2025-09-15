/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  View,
  Image,
  ScrollView,
  FlatList,
  Dimensions,
  Pressable,
  StyleSheet,
} from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import AppButton from '@components/basic/buttons/app_button'
import styles from './style'
import SearchHeader from '@components/SearchHeader'
import EmptyImg from '@assets/png/empty.png'
import SkeletonPlaceholder from 'react-native-skeleton-placeholder'
import { BadgeAlert, Flag, Heart, MessageSquareText, Share2 } from 'lucide-react-native'
import itemStyles from './components/ProfileImgContainer/style'
import badgeStyles from './components/BadgesContainer/style'
import { SkeletonPlaceholderComponent } from '@components/TopContentSection/TopContentSection'

interface StoreSkeletonProps {
  navigation: any
}

const StoreSkeleton: React.FC<StoreSkeletonProps> = ({ navigation }: { navigation: any }) => {
  const windowWidth = Dimensions.get('window').width
  const containerStyles = itemStyles(windowWidth)
  const skeletonData = Array.from({ length: 5 })

  const renderSkeletonItem = () => (
    <SkeletonPlaceholder borderRadius={0} backgroundColor={colors.dividerColor}>
      <SkeletonPlaceholder.Item marginTop={6} width={150} height={100} borderRadius={8} />
    </SkeletonPlaceholder>
  )

  return (
    <ScrollView style={styles.mainContainer}>
      <SearchHeader navigation={navigation} />
      <View style={styles.profileDetailContainer}>
        <View>
          <SkeletonPlaceholder borderRadius={0} backgroundColor={colors.dividerColor}>
            <SkeletonPlaceholder.Item width="100%" height={100} />
          </SkeletonPlaceholder>

          <View style={containerStyles.profileImgContainer}>
            <View>
              <SkeletonPlaceholder borderRadius={0} backgroundColor={colors.dividerColor}>
                <Image style={containerStyles.profileImg} source={EmptyImg} />
              </SkeletonPlaceholder>
              <View style={containerStyles.checkContainer}>
                <BadgeAlert size={20} fill={colors.disabled} color={colors.white} />
              </View>
            </View>
          </View>

          <View style={badgeStyles.badgesContainer}>
            {[Heart, Flag].map((Icon, index) => (
              <Pressable key={index} style={badgeStyles.badge}>
                <Icon size={24} color={colors.disabled} />
              </Pressable>
            ))}
          </View>
        </View>
        <View style={skeletonStyles.infoContainer}>
          <SkeletonPlaceholder borderRadius={0} backgroundColor={colors.dividerColor}>
            <View style={skeletonStyles.infoContent}>
              <SkeletonPlaceholder.Item
                marginTop={6}
                width={160}
                height={20}
                borderRadius={8}
              />
              <View>
                {[
                  { width: 285, height: 16 },
                  { width: 219, height: 16 },
                  { width: 70, height: 20 },
                ].map((item, index) => (
                  <SkeletonPlaceholder.Item
                    key={index}
                    marginTop={6}
                    width={item.width}
                    height={item.height}
                    borderRadius={8}
                  />
                ))}
              </View>
              <SkeletonPlaceholder.Item
                marginTop={6}
                width={207}
                height={20}
                borderRadius={8}
              />
            </View>
          </SkeletonPlaceholder>
          <AppButton
            icon={<MessageSquareText size={20} color={colors.disabled} />}
            disabled
            text="Contacter le vendeur"
            style={skeletonStyles.contactButton}
            textStyle={skeletonStyles.contactButtonText}
          />
        </View>
      </View>

      <View style={styles.bottomSpacing} />
      <View style={styles.topSection}>
        <View style={skeletonStyles.topSectionHeader}>
          <Body.B16
            color={colors.disabled}
            fontWeight="Bold"
            text="Top produits de ce store"
          />
          <Body.B12 color={colors.disabled} fontWeight="Bold" text="Voir tout" />
        </View>
        <SkeletonPlaceholderComponent />
      </View>
      <View style={skeletonStyles.productList}>
        <FlatList
          data={skeletonData}
          renderItem={renderSkeletonItem}
          keyExtractor={(_, index) => index.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={skeletonStyles.productListContent}
        />
      </View>
      <View style={styles.bottomSpacing} />
      <View style={skeletonStyles.footer}>
        <SkeletonPlaceholder borderRadius={0} backgroundColor={colors.dividerColor}>
          <View style={skeletonStyles.footerContent}>
            <SkeletonPlaceholder.Item marginTop={6} width={180} height={20} borderRadius={8} />
            <View style={skeletonStyles.footerRow}>
              <View>
                {[
                  { width: 50, height: 20 },
                  { width: 120, height: 13 },
                  { width: 150, height: 13 },
                  { width: 140, height: 13 },
                ].map((item, index) => (
                  <SkeletonPlaceholder.Item
                    key={index}
                    marginTop={6}
                    width={item.width}
                    height={item.height}
                    borderRadius={8}
                  />
                ))}
              </View>
              <View style={skeletonStyles.footerColumn}>
                {Array(5)
                  .fill(undefined)
                  .map((_, index) => (
                    <SkeletonPlaceholder.Item
                      key={index}
                      marginTop={6}
                      width={120}
                      height={7}
                      borderRadius={8}
                    />
                  ))}
              </View>
            </View>
          </View>
        </SkeletonPlaceholder>
      </View>
    </ScrollView>
  )
}

const skeletonStyles = StyleSheet.create({
  infoContainer: {
    flexDirection: 'column',
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 25,
  },
  infoContent: {
    flexDirection: 'column',
    gap: 25,
  },
  contactButton: {
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderColor: colors.disabled,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactButtonText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.disabled,
    fontFamily: 'Inter-Bold',
  },
  bottomSpacing: {
    // your styles here
  },
  topSection: {
    // your styles here
  },
  topSectionHeader: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  productList: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  productListContent: {
    gap: 10,
  },
  footer: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  footerContent: {
    flexDirection: 'column',
    gap: 25,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerColumn: {
    gap: 5,
  },
})

export default StoreSkeleton
