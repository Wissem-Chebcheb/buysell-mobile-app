/* eslint-disable react/prop-types */
import { TextStyle, ViewStyle } from 'react-native'
import PrimaryButton from '../primary_button'
import colors from '@config/colors'

type ButtonOptionProps = {
  style?: ViewStyle | ViewStyle[]
  textStyle?: TextStyle | TextStyle[]
  isSelected?: boolean
  title: string
  index: any
  onPress: () => void
}
export const ButtonOption: React.FC<ButtonOptionProps> = (props) => (
  <PrimaryButton
    style={{
      ...(!props.isSelected ? { backgroundColor: colors.backgroundColor } : {}),
      ...props.style,
    }}
    textStyle={{
      fontSize: 12,
      ...(!props.isSelected ? { color: colors.dark, fontWeight: '400' } : {}),
      ...props.textStyle, // attention, ici tu avais props.style au lieu de props.textStyle
    }}
    onPress={props.onPress}
    text={props.title}
    key={props.index}
  />
)
