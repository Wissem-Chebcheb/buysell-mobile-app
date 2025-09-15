/* eslint-disable react/prop-types */
import { Image, Pressable, TouchableOpacity, View } from 'react-native'
import styles from '../style'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import Config from 'react-native-config'
import EmptyImg from '@assets/png/empty.png'
import Body from '@components/Text/Body'
import { BadgeCheck, Building2, CircleUser, Eye, ThumbsUp } from 'lucide-react-native'
import colors from '@config/colors'
import { formatPrice } from '@utils/format'
import { t } from 'i18next'
interface HeaderSectionProps {
  type: number
  store: any
  navigation?: NavigationProp<ParamListBase>
  sellerType?: string
  disabled?: boolean
  isLiked: boolean
  shopName?: string
  title: any
  price?: number
  discount?: string
  totalViews: number
  handleLikePress: () => Promise<void>
  likes: number
  isStoreVerified?: boolean
}

const HeaderSection: React.FC<HeaderSectionProps> = (props) => {
  const Icon = props.sellerType == 'store' ? Building2 : CircleUser
  const getProfileImageUri = (profilePath: any) => {
    if (profilePath) {
      return {
        uri: `${Config.BASE_URL}/${props.store?.profilePath}`,
      }
    }
    return EmptyImg
  }
  return (
    <View style={{ gap: 10 }}>
      {props.type == 2 && (
        <TouchableOpacity
          style={styles?.infoContainer}
          onPress={() =>
            props.navigation?.navigate('StoreDetail', {
              id: props.store.id,
              type: props.store.tradeMark ? 'artisan' : 'store',
            })
          }
        >
          <View style={styles.imgContainer}>
            <Image
              source={getProfileImageUri(props.store?.profilePath)}
              style={{ width: 20, height: 20, borderRadius: 50 }}
            />
          </View>
          <Body.B14 text={props.shopName + ''} color={colors.disabled} />
          {props.isStoreVerified && (
            <BadgeCheck color={colors.white} fill={colors.goodGreen} />
          )}
        </TouchableOpacity>
      )}

      <View style={styles.titleContainer}>
        {props.type == 1 && (
          <Icon size={20} color={props.disabled ? colors.disabled : colors.goodBlack} />
        )}
        {props.type == 1 ? (
          <Body.B14
            text={props.title ?? '-'}
            fontWeight={'Bold'}
            color={props.disabled ? colors.disabled : colors.goodBlack}
          />
        ) : (
          <Body.B12
            text={props.title}
            fontWeight={'Bold'}
            color={props.disabled ? colors.disabled : colors.goodBlack}
          />
        )}
      </View>
      {props.type == 2 && (
        <View style={styles.priceContainer}>
          {+props.discount > 0 && (
            <Body.B16
              text={`${formatPrice(+props.discount)} ${t('common.DA')}`}
              color={colors.goodBlack}
              fontWeight={'Bold'}
            />
          )}
          <Body.B16
            text={`${props.price ? formatPrice(props.price) : 0} ${t('common.DA')}`}
            color={colors.goodBlack}
            style={
              +props.discount > 0 ? { fontSize: 14, textDecorationLine: 'line-through' } : {}
            }
            fontWeight={+props.discount > 0 ? undefined : 'Bold'}
          />
        </View>
      )}
      {props.type == 2 && (
        <View
          style={{
            flexDirection: 'row',
            gap: 20,
            alignItems: 'center',
          }}
        >
          <View style={styles.interactionItem}>
            <Eye size={15} color={colors.disabled} />
            <Body.B12
              text={
                `${props.totalViews} ` +
                (props.totalViews <= 1 ? t('common.Vue') : t('common.Vues'))
              }
              color={colors.disabled}
            />
          </View>
          <Pressable
            disabled={props.disabled}
            onPress={props.handleLikePress}
            style={[styles.interactionItem]}
          >
            <ThumbsUp
              size={15}
              color={!props.disabled && props.isLiked ? colors.primary : colors.disabled}
              fill={!props.disabled && props.isLiked ? colors.primary : 'none'}
            />
            <Body.B12
              text={t('common.like', { value: props.likes, defaultValue: '0' })}
              color={colors.disabled}
            />
          </Pressable>
        </View>
      )}
    </View>
  )
}
export default HeaderSection
