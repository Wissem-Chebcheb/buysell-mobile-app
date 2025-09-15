import AppTextInput from '@components/basic/inputs/app_text_input'
import colors from '@config/colors'
import { DimWidth } from '@utils/constants'
import { SendHorizontal } from 'lucide-react-native'
import React, { RefObject } from 'react'
import { StyleSheet, View, ActivityIndicator, TextInput, TouchableOpacity } from 'react-native'

interface CommentProps {
  value: string
  handleValue: (text: string) => void
  inputRef: RefObject<TextInput>
  handleEdit: any
  loading: boolean
  currentComment: string
}
const EditComment: React.FC<CommentProps> = ({
  value,
  handleValue,
  inputRef,
  handleEdit,
  loading,
  currentComment,
}) => {
  return (
    <View style={styles.section}>
      <AppTextInput
        inputRef={inputRef}
        multiline
        value={value}
        containerStyle={styles.container}
        onChangeText={handleValue}
        RightIcon={
          <TouchableOpacity disabled={value === currentComment} onPress={handleEdit}>
            {!loading ? (
              <SendHorizontal
                color={value !== currentComment ? colors.mainColor : colors.disabled}
                fill={value === currentComment ? colors.disabled : 'white'}
              />
            ) : (
              <ActivityIndicator color={colors.disabled} />
            )}
          </TouchableOpacity>
        }
      />
    </View>
  )
}

export default EditComment

const styles = StyleSheet.create({
  section: {
    width: '100%',
    flexDirection: 'row',
  },
  container: {
    width: DimWidth,
    padding: 10,
    borderRadius: 0,
    borderWidth: 0.17,
    paddingHorizontal: 20,
    borderBottomWidth: 0,
  },
})
