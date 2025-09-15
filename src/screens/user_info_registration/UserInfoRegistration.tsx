import FormUser from '@components/FormUser'
import { useUserInfoRegistration } from './UserInfoRegistration.presenter'

import { UserInfoRegistrationProps } from '@Types/auth.types'

const UserInfoRegistration = ({ navigation }: Readonly<UserInfoRegistrationProps>) => {
  const {
    setFieldValue,
    handleChange,
    handleBlur,
    handleSubmit,
    errors,
    touched,
    values,
    isLoading,
    setValues,
  } = useUserInfoRegistration({ navigation })

  return (
    <FormUser
      setValues={setValues}
      errors={errors}
      handleBlur={handleBlur}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      isLoading={isLoading}
      navigation={navigation}
      setFieldValue={setFieldValue}
      touched={touched}
      values={values}
    />
  )
}

export default UserInfoRegistration
