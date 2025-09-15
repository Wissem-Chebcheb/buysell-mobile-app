import { ReactNode } from 'react'
import { View } from 'react-native'

const Badge = ({ icon, color }: { icon: ReactNode; color: string }) => {
  return (
    <View
      style={{
        backgroundColor: color,
        paddingHorizontal: 4,
        paddingVertical: 4,
        borderRadius: 6,
      }}
    >
      {icon}
    </View>
  )
}

export default Badge
