import BottomSheet from '@gorhom/bottom-sheet'
import React, { RefObject } from 'react'
import { Image, ImageSourcePropType, TouchableOpacity, View } from 'react-native'
import { X } from 'lucide-react-native'
import Body from '@components/Text/Body'
import meta from '@assets/png/Facebook.png'
import insta from '@assets/png/Instagram.png'
import what from '@assets/png/whatsapp-35.png'
import empty from '@assets/png/empty.png'
import copy from '@assets/png/Copy.png'
import mesenger from '@assets/png/Mesenger.png'
import colors from '@config/colors'
import { FlatList } from 'react-native-gesture-handler'
import CustomBottomSheet from '@components/CustomBottomSheet'
interface ShareProps {
  bottomSheetRef: RefObject<BottomSheet>
}
interface MediaProps {
  id: number
  image: ImageSourcePropType
  label: string
}
const loadData: MediaProps[] = [
  {
    image: copy,
    label: 'Copier le lien',
    id: 1,
  },
  {
    image: meta,
    label: 'Facebook',
    id: 2,
  },
  {
    image: insta,
    label: 'Instagram',
    id: 3,
  },
  {
    image: mesenger,
    label: 'Mesenger',
    id: 4,
  },
  {
    image: what,
    label: 'WhatsApp',
    id: 5,
  },
]
const ShareItem = ({ image, label, id }: MediaProps) => (
  <TouchableOpacity
    key={id}
    style={{
      marginLeft: 25,
      gap: 10,
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <Image source={image} loadingIndicatorSource={empty} />
    <Body.B14 text={label} />
  </TouchableOpacity>
)
const ShareBottomSheet: React.FC<ShareProps> = ({ bottomSheetRef }) => {
  return (
    <CustomBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={['23%']}>
      <View
        style={{
          flexDirection: 'column',
          gap: 25,
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'center', position: 'relative' }}>
          <TouchableOpacity
            style={{ top: 0, position: 'absolute', right: 20 }}
            onPress={() => bottomSheetRef.current?.close()}
          >
            <X size={20} color={colors.goodDark} />
          </TouchableOpacity>
          <Body.B16 fontFamily="Inter" text={'Partager'} fontWeight="Bold" />
        </View>
        <FlatList
          contentContainerStyle={{ paddingRight: 15 }}
          data={loadData}
          showsHorizontalScrollIndicator={false}
          horizontal={true}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <ShareItem {...item} />}
        />
      </View>
    </CustomBottomSheet>
  )
}

export default ShareBottomSheet
