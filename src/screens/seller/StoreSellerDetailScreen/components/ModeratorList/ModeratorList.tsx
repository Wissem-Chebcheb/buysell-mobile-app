import Body from '@components/Text/Body'
import colors from '@config/colors'
import { Pencil, Plus, Trash2 } from 'lucide-react-native'
import { View, TouchableOpacity } from 'react-native'
import styles from './style'
import { moderators } from './data'
import BottomSheet from '@gorhom/bottom-sheet'
import { t } from 'i18next'

const ModeratorItem = ({
  name,
  location,
  phone,
}: {
  name: string
  location: string
  phone: string
}) => (
  <>
    <View style={styles.spacing} />
    <View style={styles.itemContainer}>
      <View>
        <Body.B14 text={name} color={colors.goodBlack} />
        <Body.B12 text={location} color={colors.disabled} />
      </View>
      <Body.B14 text={phone} color={colors.goodBlack} />
      <View style={styles.actionsContainer}>
        <TouchableOpacity>
          <Pencil size={20} color={colors.drak} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Trash2 size={20} color={colors.notificationColor} />
        </TouchableOpacity>
      </View>
    </View>
  </>
)

const ModeratorList = ({
  bottomSheetRef,
}: {
  bottomSheetRef: React.RefObject<BottomSheet> | null
}) => {
  return (
    <View>
      <View style={styles.mainContainer}>
        <Body.B14 text={t('common.admins')} color={colors.goodBlack} fontWeight="Bold" />
        <TouchableOpacity onPress={() => bottomSheetRef?.current?.snapToIndex(0)}>
          <Plus color={colors.drak} />
        </TouchableOpacity>
      </View>
      {moderators.map((moderator, index) => (
        <ModeratorItem
          key={index}
          name={moderator.name}
          location={moderator.location}
          phone={moderator.phone}
        />
      ))}
    </View>
  )
}

export default ModeratorList
