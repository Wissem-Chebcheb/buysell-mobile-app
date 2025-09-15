import Body from '@components/Text/Body'
import colors from '@config/colors'
import { X } from 'lucide-react-native'
import React, { FC } from 'react'
import { Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native'

interface Props {
  containerStyle?: StyleProp<ViewStyle>
  label: string
  onDelete: () => void
}
const Deletable: FC<Props> = ({ label, onDelete }) => {
  return (
    <Pressable onPress={onDelete} style={styles.section}>
      <Body.B14 text={label} color={colors.white} />
      <X color={colors.white} size={15} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 5,
    paddingVertical: 5,
    backgroundColor: colors.mainColor,
    borderRadius: 15,
    gap: 5,
    alignItems: 'center',
    flexDirection: 'row',
  },
})
export default Deletable
