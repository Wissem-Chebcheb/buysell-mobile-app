/* eslint-disable @typescript-eslint/no-explicit-any */
import { View } from 'react-native'
import Body from '@components/Text/Body'
import AppButton from '@components/basic/buttons/app_button'
import styles from './style'
import moment from 'moment'
import 'moment/dist/locale/de'
import 'moment/locale/fr'
import { useSelector } from 'react-redux'
import { RootState } from '@services/redux/store'
import AuthCard from '@components/AuthCard/AuthCard'
import { NavigationProp } from '@react-navigation/native'
import i18next, { t } from 'i18next'
import { useEditUserPresenter } from './EditUser.Presenter'
import FormUser from '@components/FormUser'
import i18n from '@i18n/i18n.config'

const InfoItem = ({ item, value }: { item: string; value: string }) => {
  return (
    <View style={styles.item}>
      <Body.B12 text={item} color={'#C2C2C2'} />
      <Body.B16 text={value} color={'#272626'} />
    </View>
  )
}

const InfoContainer = ({ setIsEdit, data }: { setIsEdit: any; data: any }) => {
  return (
    <>
      <View style={styles.itemsContainer}>
        <InfoItem item={t('common.last_name')} value={data?.lastName} />
        <InfoItem item={t('common.first_name')} value={data?.firstName} />
        <InfoItem
          item={t('common.birth_date')}
          value={moment(data?.birthdate).locale(i18next.language).format('DD/MM/YYYY')}
        />
        {data?.email && <InfoItem item={t('email')} value={data?.email} />}
        {data?.phoneNumber && <InfoItem item={t('phoneNumber')} value={data?.phoneNumber} />}
        <InfoItem
          item={t('common.gender')}
          value={data?.gender == 'male' ? t('common.male') : t('common.female')}
        />
        <InfoItem
          item={t('common.wilaya')}
          value={
            i18n.language === 'ar'
              ? data?.address?.wilaya?.nameAr
              : data?.address?.wilaya?.name
          }
        />
        <InfoItem
          item={t('common.city')}
          value={
            i18n.language === 'ar'
              ? data?.address?.commune?.nameAr
              : data?.address?.commune?.name
          }
        />
      </View>
      <View style={styles.p10} />
      <View style={styles.buttonsContainer}>
        {/* <AppButton
          text={t('common.delete_account')}
          style={styles.removeButton}
          textStyle={styles.removeButtonText}
        /> */}
        <AppButton
          text={t('common.edit_info')}
          onPress={() => setIsEdit(true)}
          style={styles.editButton}
          textStyle={styles.editButtonText}
        />
      </View>
    </>
  )
}

const EditInformationScreen = ({ navigation }: { navigation: NavigationProp<any> }) => {
  const { loggedin } = useSelector((state: RootState) => state.auth)
  const {
    isEdit,
    isLoadingUpdate,
    errors,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    setValues,
    touched,
    values,
    setIsEdit,
    data,
  } = useEditUserPresenter()
  if (!loggedin) {
    return <AuthCard navigation={navigation} />
  }

  return <View style={styles.mainContainer}>{renderContent()}</View>

  function renderContent() {
    if (!isEdit) {
      return <InfoContainer setIsEdit={setIsEdit} data={data} />
    } else {
      return (
        <FormUser
          isEdit
          errors={errors}
          handleBlur={handleBlur}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          isLoading={isLoadingUpdate}
          navigation={navigation}
          setFieldValue={setFieldValue}
          setValues={setValues}
          touched={touched}
          values={values}
        />
      )
    }
  }
}

export default EditInformationScreen
