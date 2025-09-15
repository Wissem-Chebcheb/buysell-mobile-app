import { t } from 'i18next'
import * as yup from 'yup'

const SignInValidationSchema = yup.object().shape({
  phoneNumber: yup
    .string()
    .transform((value) => value?.replace(/\s+/g, ''))
    .required(t('required'))
    .test('is-valid-phone', t('phone'), function (value) {
      if (!value) return false
      if (value.startsWith('0')) {
        return value.length === 10 && /^0[5679]\d{8}$/.test(value)
          ? true
          : this.createError({ message: t('phone') })
      } else {
        return value.length === 9 && /^[5679]\d{8}$/.test(value)
          ? true
          : this.createError({ message: t('phone') })
      }
    }),
})

const EmailValidationSchema = yup.object().shape({
  email: yup.string().email(t('invalidEmail')).required(t('required')),
})

const offerValidationSchema = () => {
  return yup.object().shape({
    title: yup
      .string()
      .trim()
      .required(t('required'))
      .min(3, t('min', { min: 3 })),
    categoryCode: yup.string().required(t('required')),
    subCategoryCode: yup.string().required(t('required')),
    // description: yup
    //   .string()
    //   .optional()
    //   // .max(1024, t('max', { max: 1024 }))
    //   // .min(5, t('min', { min: 5 }))
    //   .trim(),
    price: yup.string().trim().required(t('required')),
    discount: yup
      .string()
      .trim()
      .test('is-less-than-price', t('price'), function (value) {
        const { price } = this.parent
        return !value || Number(value) <= Number(price)
      }),
    devisCondition: yup.string().trim(),
    delivery: yup.string().trim(),
    deliveryCompanyIds: yup.array().of(yup.string()),
    withPersonalDelivery: yup.boolean().default(false),
    state: yup.string(),
  })
}

const userValidationSchema = () => {
  return yup.object().shape({
    firstName: yup
      .string()
      .required(t('required'))
      .min(2, t('min', { min: 2 }))
      .max(20, t('max', { max: 20 })),
    lastName: yup
      .string()
      .required(t('required'))
      .min(2, t('min', { min: 2 }))
      .max(20, t('max', { max: 20 })),
    phoneNumber: yup
      .string()
      .nullable()
      .transform((value) => value?.replace(/\s+/g, ''))
      .test('is-valid-phone', t('phone'), function (value) {
        if (!value) return true
        if (value.startsWith('0')) {
          return value.length === 10 && /^0[5679]\d{8}$/.test(value)
            ? true
            : this.createError({ message: t('phone') })
        } else {
          return value.length === 9 && /^[5679]\d{8}$/.test(value)
            ? true
            : this.createError({ message: t('phone') })
        }
      }),
    email: yup.string().email(t('invalidEmail')).optional(),
    communeId: yup.string().required(t('communeCode')),
    wilayaId: yup.string().required(t('wilayaCode')),
  })
}

const enterpriseValidationSchema = () => {
  return yup.object().shape({
    name: yup
      .string()
      .required(t('required'))
      .min(3, t('min', { min: 3 }))
      .label(t('enterpriseName')),
    description: yup
      .string()
      .min(5, t('min', { min: 5 }))
      .optional()
      .label(t('enterpriseDescription')),
    mainActivity: yup.string().label(t('domain')).required(t('required')),
    communeId: yup.string().label(t('communeCode')).required(t('required')),
    wilayaId: yup.string().label(t('wilayaCode')).required(t('required')),
    address: yup
      .string()
      .required(t('required'))
      .min(5, t('min', { min: 5 }))
      .label(t('address')),
    email: yup
      .string()
      .trim()
      .label(t('enterpriseEmail'))
      .required(t('required'))
      .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, t('invalidEmail')),
    phoneNumber: yup
      .string()
      .transform((value) => value?.replace(/\s+/g, ''))
      .required(t('required'))
      .test('is-valid-phone', t('phone'), function (value) {
        if (!value) return false
        if (value.startsWith('0')) {
          return value.length === 10 && /^0[5679]\d{8}$/.test(value)
            ? true
            : this.createError({ message: t('phone') })
        } else {
          return value.length === 9 && /^[5679]\d{8}$/.test(value)
            ? true
            : this.createError({ message: t('phone') })
        }
      })
      .label(t('phoneNumber')),
    fixePhoneNumber: yup
      .string()
      .optional()
      .test('is-valid-phone', t('invalidFixedPhone'), function (value) {
        if (!value) return true
        const startsWithZero = value?.startsWith('0')
        const validWithZero =
          startsWithZero && value.length === 9 && /^(02|03|04)\d{7}$/.test(value)
        const validWithoutZero =
          !startsWithZero && value.length === 8 && /^[234]\d{7}$/.test(value)

        if (validWithZero || validWithoutZero) {
          return true
        }

        return this.createError({
          message: startsWithZero ? t('fixedPhoneWithZero') : t('fixedPhoneWithoutZero'),
        })
      })
      .label(t('fixedPhoneNumber')),
  })
}

const particularValidationSchema = () => {
  return yup.object().shape({
    name: yup
      .string()
      .required(t('required'))
      .min(3, t('min', { min: 3 }))
      .label(t('particularName')),
    description: yup
      .string()
      .min(5, t('min', { min: 5 }))
      .label(t('particularDescription'))
      .optional(),
    communeId: yup.string().label(t('communeCode')).required(t('required')),
    wilayaId: yup.string().label(t('wilayaCode')).required(t('required')),
    address: yup
      .string()
      .required(t('required'))
      .min(5, t('min', { min: 5 }))
      .label(t('address')),
    email: yup
      .string()
      .trim()
      .label(t('email'))
      .required(t('required'))
      .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, t('invalidEmail')),
    phoneNumber: yup
      .string()
      .transform((value) => value?.replace(/\s+/g, ''))
      .required(t('required'))
      .test('is-valid-phone', t('phone'), function (value) {
        if (!value) return false
        if (value.startsWith('0')) {
          return value.length === 10 && /^0[5679]\d{8}$/.test(value)
            ? true
            : this.createError({ message: t('phone') })
        } else {
          return value.length === 9 && /^[5679]\d{8}$/.test(value)
            ? true
            : this.createError({ message: t('phone') })
        }
      })
      .label(t('phoneNumber')),
    fixePhoneNumber: yup
      .string()
      .optional()
      .test('is-valid-phone', t('invalidFixedPhone'), function (value) {
        if (!value) return true
        const startsWithZero = value?.startsWith('0')
        const validWithZero =
          startsWithZero && value.length === 9 && /^(02|03|04)\d{7}$/.test(value)
        const validWithoutZero =
          !startsWithZero && value.length === 8 && /^[234]\d{7}$/.test(value)

        if (validWithZero || validWithoutZero) {
          return true
        }

        return this.createError({
          message: startsWithZero ? t('fixedPhoneWithZero') : t('fixedPhoneWithoutZero'),
        })
      })
      .label(t('fixedPhoneNumber')),
  })
}

const artisanValidationSchema = () => {
  return yup.object().shape({
    name: yup
      .string()
      .required(t('required'))
      .min(3, t('minCharacters', { min: 3 }))
      .label(t('artisanName')),
    mainActivity: yup.string().label(t('domain')).required(t('required')),
    communeId: yup.string().label(t('communeCode')).required(t('required')),
    wilayaId: yup.string().label(t('wilayaCode')).required(t('required')),
    address: yup.string().label(t('address')).required(t('required')),
    email: yup
      .string()
      .email(t('invalidEmail'))
      .label(t('artisanEmail'))
      .optional()
      .nullable(),
    description: yup
      .string()
      .optional()
      .min(5, t('minCharacters', { min: 5 }))
      .label(t('artisanDescription')),
    phoneNumber: yup
      .string()
      .transform((value) => value?.replace(/\s+/g, ''))
      .required(t('required'))
      .test('is-valid-phone', t('phone'), function (value) {
        if (!value) return false
        if (value.startsWith('0')) {
          return value.length === 10 && /^0[5679]\d{8}$/.test(value)
            ? true
            : this.createError({
                message: t('phone10Digits'),
              })
        } else {
          return value.length === 9 && /^[5679]\d{8}$/.test(value)
            ? true
            : this.createError({
                message: t('phone9Digits'),
              })
        }
      })
      .label(t('phoneNumber')),
    image: yup
      .string()
      .optional()
      .test('fileType', t('invalidFileType'), function (value) {
        if (!value) {
          return true
        }
        const isImageOrFile = value.startsWith('content://') || value.startsWith('file://')
        return isImageOrFile
      }),
  })
}

const sellerDeliveryCompanySchema = () =>
  yup.object().shape({
    deliveryCompanyId: yup.string().required(t('required')),
    wilayaId: yup.string().required(t('required')),
    communeId: yup.string().required(t('required')),
    label: yup.string().trim().optional().nullable(),
    accessToken: yup
      .string()
      .trim()
      .required(t('required'))
      .min(5, t('minCharacters', { min: 5 })),
    accessKey: yup
      .string()
      .trim()
      .required(t('required'))
      .min(4, t('minCharacters', { min: 4 })),
    username: yup
      .string()
      .trim()
      .required(t('required'))
      .min(3, t('minCharacters', { min: 3 })),
    password: yup.string().trim().required(t('required')),
  })
const personalDeliverySchema = () => {
  return yup.object().shape({
    wilayaIds: yup.array().of(yup.string()).required(t('required')),
    deliveries: yup.array().of(
      yup.object().shape({
        id: yup.string().optional(),
        wilayaId: yup.string().required(t('required')),
        price: yup.number().typeError(t('mustBeNumber')).required(t('priceRequired')),
        deliveryTime: yup
          .number()
          .typeError(t('mustBeNumber'))
          .integer(t('mustBeInteger'))
          .positive(t('mustBePositive'))
          .required(t('required')),
      })
    ),
  })
}

export {
  SignInValidationSchema,
  EmailValidationSchema,
  offerValidationSchema,
  userValidationSchema,
  enterpriseValidationSchema,
  artisanValidationSchema,
  particularValidationSchema,
  sellerDeliveryCompanySchema,
  personalDeliverySchema,
}
