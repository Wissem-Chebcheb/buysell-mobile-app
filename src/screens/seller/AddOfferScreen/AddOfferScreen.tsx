/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import OffreWizard from '@components/OffreWizard/OffreWizard'

const AddOfferScreen = ({ navigation, route }: { navigation: any; route: any }) => {
  return <OffreWizard navigation={navigation} saveData={route?.params?.save} />
}

export default AddOfferScreen
