import { KeyboardAvoidingView, ScrollView, View } from 'react-native'
import styles from './style/index'
import AppText from '@components/basic/app_text'
import * as yup from 'yup'
import PrimaryButton from '@components/basic/buttons/primary_button'
import { useFormik } from 'formik'
import AppTextInput from '@components/basic/inputs/app_text_input'
import SelectDropdown from 'react-native-select-dropdown'
import { useState } from 'react'
import { errorCodes } from '@react-native-documents/picker'
import { t } from 'i18next'
import { logError } from '@utils/firebase'
import { pickDocument } from '@utils/general'

const status = ['SARL', 'EURL', 'Personne physique']
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const standardCompanyValidationShape: any = {
  status: yup
    .string()
    .label('status')
    .oneOf(['SARL', 'EURL', 'Personne physique'], 'Invalid status'),

  RC: yup
    .mixed()
    .required('RC is required')
    .test(
      'fileType',
      'Invalid file type. Only images or files are allowed.',
      function (value) {
        if (!value) {
          return true
        } // If no file is uploaded, validation is considered successful

        const isImageOrFile =
          (value instanceof File && value.type.startsWith('image/')) ||
          (value instanceof File && value.type.startsWith('application/'))

        return isImageOrFile
      }
    ),

  AI: yup
    .mixed()
    .test(
      'fileType',
      'Invalid file type. Only images or files are allowed.',
      function (value) {
        if (!value) {
          return true
        } // If no file is uploaded, validation is considered successful

        const isImageOrFile =
          (value instanceof File && value.type.startsWith('image/')) ||
          (value instanceof File && value.type.startsWith('application/'))

        return isImageOrFile
      }
    ),

  NIF: yup
    .mixed()
    .test(
      'fileType',
      'Invalid file type. Only images or files are allowed.',
      function (value) {
        if (!value) {
          return true
        } // If no file is uploaded, validation is considered successful

        const isImageOrFile =
          (value instanceof File && value.type.startsWith('image/')) ||
          (value instanceof File && value.type.startsWith('application/'))

        return isImageOrFile
      }
    ),

  NIS: yup
    .mixed()
    .test(
      'fileType',
      'Invalid file type. Only images or files are allowed.',
      function (value) {
        if (!value) {
          return true
        } // If no file is uploaded, validation is considered successful

        const isImageOrFile =
          (value instanceof File && value.type.startsWith('image/')) ||
          (value instanceof File && value.type.startsWith('application/'))

        return isImageOrFile
      }
    ),
}

interface CompanyFormValues {
  status: 'SARL' | 'EURL' | 'Personne physique'
  displayName: { firstName: string; lastName: string }
  denomination: string

  RC: File | null
  AI?: File | null
  NIF?: File | null
  NIS?: File | null
}
export default function CompanyValidationModal() {
  const [companyValidationSchema, setCompanyValidationSchema] = useState(
    yup.object().shape(standardCompanyValidationShape)
  )
  const initialValues: CompanyFormValues = {
    status: 'SARL',
    displayName: { firstName: '', lastName: '' },
    denomination: '',
    RC: null,
    AI: null,
    NIF: null,
    NIS: null,
  }

  const handleError = (err: unknown) => {
    if (errorCodes.IN_PROGRESS === err?.code) {
      // User cancelled the picker, exit any dialogs or menus and move on
    } else {
      throw err
    }
  }

  const { handleChange, handleBlur, handleSubmit, values, errors, touched } = useFormik({
    initialValues: initialValues,

    validationSchema: companyValidationSchema,
    onSubmit: (values) => {},
  })
  return (
    <KeyboardAvoidingView behavior="height" enabled={true}>
      <ScrollView>
        <View style={styles.CompanyValidationModal}>
          <AppText text="Registration" style={styles.headerTitle} />
          <View style={styles.inputsContainer}>
            <SelectDropdown
              data={status}
              onSelect={(selectedItem, index) => {
                handleChange('status')(selectedItem)
                if (selectedItem === 'Personne physique') {
                  const newValidationSchema = {
                    ...standardCompanyValidationShape,
                    displayName: yup.object().shape({
                      firstName: yup.string().required('First name is required'),
                      lastName: yup.string().required('Last name is required'),
                    }),
                  }

                  setCompanyValidationSchema(yup.object().shape(newValidationSchema))
                } else {
                  const newValidationSchema = {
                    ...standardCompanyValidationShape,
                    denomination: yup.string().required('Denomination is required'),
                  }

                  setCompanyValidationSchema(yup.object().shape(newValidationSchema))
                }
              }}
              buttonTextAfterSelection={(selectedItem) => {
                // text represented after item is selected
                // if data array is an array of objects then return selectedItem.property to render after item is selected
                return selectedItem
              }}
              rowTextForSelection={(item) => {
                // text represented for each item in dropdown
                // if data array is an array of objects then return item.property to represent item in dropdown
                return item
              }}
            />

            {values.status === 'Personne physique' ? (
              <View style={styles.inputsContainer}>
                <AppTextInput
                  error={
                    errors.displayName?.firstName && touched.displayName?.firstName
                      ? errors.displayName.firstName
                      : undefined
                  }
                  inputProps={{
                    onChangeText: handleChange('displayName.firstName'),
                    onBlur: handleBlur('displayName.firstName'),
                    value:
                      typeof values.displayName === 'object'
                        ? values.displayName.firstName
                        : '',

                    // keyboardType: 'phone-pad',
                    // textContentType: 'telephoneNumber',
                  }}
                />

                <AppTextInput
                  error={
                    errors.displayName?.lastName && touched.displayName?.lastName
                      ? errors.displayName.lastName
                      : undefined
                  }
                  inputProps={{
                    onChangeText: handleChange('displayName.lastName'),
                    onBlur: handleBlur('displayName.lastName'),
                    value:
                      typeof values.displayName === 'object'
                        ? values.displayName.lastName
                        : '',
                  }}
                />
              </View>
            ) : (
              <AppTextInput
                error={
                  errors.denomination && touched.denomination ? errors.denomination : undefined
                }
                inputProps={{
                  onChangeText: handleChange('denomination'),
                  onBlur: handleBlur('denomination'),
                  value: values.denomination,
                }}
              />
            )}
            <PrimaryButton
              text={t('modal.upload_business')}
              onPress={async () => {
                try {
                  const pickerResult = await pickDocument()
                  handleChange('RC')(pickerResult.uri)
                } catch (e) {
                  logError(e)
                  handleError(e)
                }
              }}
            />
            <AppText text={errors.RC ? errors.RC : ''} style={{ color: 'red' }} />

            <PrimaryButton
              text={t('modal.upload_tax')}
              onPress={async () => {
                try {
                  const pickerResult = await pickDocument()
                  handleChange('AI')(pickerResult.uri)
                } catch (e) {
                  logError(e)
                  handleError(e)
                }
              }}
            />
            <PrimaryButton
              text={t('modal.nif')}
              onPress={async () => {
                try {
                  const pickerResult = await pickDocument()
                  handleChange('NIF')(pickerResult.uri)
                } catch (e) {
                  logError(e)
                  handleError(e)
                }
              }}
            />
            <PrimaryButton
              text={t('modal.nis')}
              onPress={async () => {
                try {
                  const pickerResult = await pickDocument()
                  handleChange('NIC')(pickerResult.uri)
                } catch (e) {
                  logError(e)
                  handleError(e)
                }
              }}
            />
          </View>
          <PrimaryButton text={t('modal.register')} onPress={handleSubmit} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
