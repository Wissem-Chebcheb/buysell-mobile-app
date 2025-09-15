/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { View } from 'react-native'
import { ActivityIndicator } from 'react-native-paper'
import useEditProductPresenter from './EditProduct.presenter'
import OffreWizard from '@components/OffreWizard/OffreWizard'
import colors from '@config/colors'

const EditProduct = ({ navigation, route }: { navigation: any; route: any }) => {
  const { data, isLoading, backFromCamera, picture } = useEditProductPresenter({ route })
  if (isLoading)
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.primary} size={50} />
      </View>
    )
  return (
    <OffreWizard
      isEdit
      picture={picture}
      backFromCamera={backFromCamera}
      data={data}
      navigation={navigation}
      saveData={route?.params?.save}
    />
  )
}

export default EditProduct
