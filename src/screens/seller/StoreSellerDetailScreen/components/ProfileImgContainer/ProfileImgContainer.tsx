import colors from '@config/colors'
import { BadgeAlert, BadgeCheck, Building2 } from 'lucide-react-native'
import { Dimensions, View, Image } from 'react-native'
import itemStyles from './style'
import { ProfileimgContainerProps } from '@Types/global.types'

const ProfileImgContainer: React.FC<ProfileimgContainerProps> = ({
  logo,
  disabled,
  isStoreVerified = false,
}: ProfileimgContainerProps) => {
  const windowWidth = Dimensions.get('window').width
  const styles = itemStyles(windowWidth)
  return (
    <View style={styles.profileImgContainer}>
      <View>
        {disabled ? (
          <View style={styles.padding10}>
            <Building2
              width={windowWidth * 0.15}
              height={windowWidth * 0.1}
              color={colors.disabled}
            />
          </View>
        ) : (
          <Image style={styles.profileImg} source={logo} />
        )}
        <View style={styles.checkContainer}>
          {isStoreVerified ? (
            <BadgeCheck size={20} fill={colors.goodGreen} color={colors.white} />
          ) : (
            <BadgeAlert size={20} fill={colors.disabled} color={colors.white} />
          )}
        </View>
      </View>
    </View>
  )
}

export default ProfileImgContainer
