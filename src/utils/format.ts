import { SellerRes } from '@Types/supplier.types'

const monthNames: { [key: string]: string[] } = {
  en: [
    'Jan.',
    'Feb.',
    'Mar.',
    'Apr.',
    'May',
    'Jun.',
    'Jul.',
    'Aug.',
    'Sep.',
    'Oct.',
    'Nov.',
    'Dec.',
  ],
  fr: [
    'Janv.',
    'Févr.',
    'Mars',
    'Avr.',
    'Mai',
    'Juin',
    'Juil.',
    'Août',
    'Sept.',
    'Oct.',
    'Nov.',
    'Déc.',
  ],
  ar: [
    'يناير',
    'فبراير',
    'مارس',
    'أبريل',
    'مايو',
    'يونيو',
    'يوليو',
    'أغسطس',
    'سبتمبر',
    'أكتوبر',
    'نوفمبر',
    'ديسمبر',
  ],
}

export const formatDateToString = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}-${month}-${year}`
}

export const convertDateToLocaleFormat = (dateString: string, locale: string): string => {
  if (!dateString) return ''
  const date = new Date(dateString)

  const day = date.getDate()
  const month = monthNames[locale][date.getMonth()]
  const year = date.getFullYear()
  const hours = date.getHours()
  const minutes = date.getMinutes()

  const formattedHours = hours.toString().padStart(2, '0')
  const formattedMinutes = minutes.toString().padStart(2, '0')

  return `${day} ${month}. ${year} - ${formattedHours}:${formattedMinutes}`
}

// export const timeAgo = (date: string | Date, addTime = true): string => {
//   const now = new Date()
//   const givenDate = new Date(date)

//   if (addTime) {
//     givenDate.setHours(givenDate.getHours() - 2)
//   }

//   const diffInSeconds = Math.floor((now.getTime() - givenDate.getTime()) / 1000)

//   const secondsInMinute = 60
//   const secondsInHour = secondsInMinute * 60
//   const secondsInDay = secondsInHour * 24
//   const secondsInMonth = secondsInDay * 30 // approximate
//   const secondsInYear = secondsInDay * 365 // approximate

//   if (diffInSeconds < secondsInMinute) {
//     return `il y a ${diffInSeconds} seconde${diffInSeconds > 1 ? 's' : ''}`
//   } else if (diffInSeconds < secondsInHour) {
//     const minutes = Math.floor(diffInSeconds / secondsInMinute)
//     return `il y a ${minutes} minute${minutes > 1 ? 's' : ''}`
//   } else if (diffInSeconds < secondsInDay) {
//     const hours = Math.floor(diffInSeconds / secondsInHour)
//     return `il y a ${hours} heure${hours > 1 ? 's' : ''}`
//   } else if (diffInSeconds < secondsInMonth) {
//     const days = Math.floor(diffInSeconds / secondsInDay)
//     return `il y a ${days} jour${days > 1 ? 's' : ''}`
//   } else if (diffInSeconds < secondsInYear) {
//     const months = Math.floor(diffInSeconds / secondsInMonth)
//     return `il y a ${months} mois`
//   } else {
//     const years = Math.floor(diffInSeconds / secondsInYear)
//     return `il y a ${years} an${years > 1 ? 's' : ''}`
//   }
// }
export const timeAgo = (date: string | Date, locale: string = 'fr'): string => {
  const now = new Date()
  const givenDate = new Date(date)

  const diffInSeconds = 2 * 60 * 60 + Math.floor((now.getTime() - givenDate.getTime()) / 1000)

  const secondsInMinute = 60
  const secondsInHour = secondsInMinute * 60
  const secondsInDay = secondsInHour * 24
  const secondsInMonth = secondsInDay * 30 // approximate
  const secondsInYear = secondsInDay * 365 // approximate

  let result = ''

  if (diffInSeconds < secondsInMinute) {
    const seconds = diffInSeconds
    if (locale === 'fr') {
      result = `${seconds} seconde${seconds > 1 ? 's' : ''}`
    } else if (locale === 'en') {
      result = `${seconds} second${seconds > 1 ? 's' : ''}`
    } else if (locale === 'ar') {
      result = `${seconds} ثانية`
    }
  } else if (diffInSeconds < secondsInHour) {
    const minutes = Math.floor(diffInSeconds / secondsInMinute)
    if (locale === 'fr') {
      result = `${minutes} minute${minutes > 1 ? 's' : ''}`
    } else if (locale === 'en') {
      result = `${minutes} minute${minutes > 1 ? 's' : ''}`
    } else if (locale === 'ar') {
      result = `${minutes} دق${minutes > 1 ? 'ائق' : 'يقة'}`
    }
  } else if (diffInSeconds < secondsInDay) {
    const hours = Math.floor(diffInSeconds / secondsInHour)
    if (locale === 'fr') {
      result = `${hours} heure${hours > 1 ? 's' : ''}`
    } else if (locale === 'en') {
      result = `${hours} hour${hours > 1 ? 's' : ''}`
    } else if (locale === 'ar') {
      result = `${hours} ساع${hours > 1 ? 'ات' : 'ة'}`
    }
  } else if (diffInSeconds < secondsInMonth) {
    const days = Math.floor(diffInSeconds / secondsInDay)
    if (locale === 'fr') {
      result = `${days} jour${days > 1 ? 's' : ''}`
    } else if (locale === 'en') {
      result = `${days} day${days > 1 ? 's' : ''}`
    } else if (locale === 'ar') {
      result = `${days} يوم`
    }
  } else if (diffInSeconds < secondsInYear) {
    const months = Math.floor(diffInSeconds / secondsInMonth)
    if (locale === 'fr') {
      result = `${months} mois`
    } else if (locale === 'en') {
      result = `${months} month${months > 1 ? 's' : ''}`
    } else if (locale === 'ar') {
      result = `${months} ${months > 1 ? 'أ' : ''}شهر`
    }
  } else {
    const years = Math.floor(diffInSeconds / secondsInYear)
    if (locale === 'fr') {
      result = `${years} an${years > 1 ? 's' : ''}`
    } else if (locale === 'en') {
      result = `${years} year${years > 1 ? 's' : ''}`
    } else if (locale === 'ar') {
      result = `${years} سن${years > 1 ? 'وات' : 'ة'}`
    }
  }

  return result
}

export const formatName = (fullName: string) => {
  const [firstName, lastName] = fullName.split(' ')

  if (!firstName || !lastName) {
    return fullName
  }

  const firstInitial = firstName.charAt(0).toUpperCase()

  return `${firstInitial}. ${lastName}`
}

export const formatPrice = (price: number): string =>
  new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price)

export const formatTime = (dateString: string): string => {
  const date = new Date(dateString)
  const hours = date.getUTCHours().toString().padStart(2, '0')
  const minutes = date.getUTCMinutes().toString().padStart(2, '0')
  return `${hours}:${minutes}`
}

export const formatDateTime = (dateString: string): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diffInMs = now.getTime() - date.getTime()
  const diffInHours = diffInMs / (1000 * 60 * 60)

  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0')

  const time = date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
  return diffInHours < 24 ? time : `${day}/${month} ${time}`
}

export const formatMonth = (dateString: string): string => {
  const date = new Date(dateString)
  const day = date.getDate().toString().padStart(2, '0')
  const monthNames = [
    'Jan',
    'Fév',
    'Mar',
    'Avr',
    'Mai',
    'Jui',
    'Jui',
    'Aoû',
    'Sep',
    'Oct',
    'Nov',
    'Déc',
  ]
  const month = monthNames[date.getMonth()]
  return `${day} ${month}`
}

export function formatPhoneNumber(phone: string): string {
  let localNumber = phone.slice(4) // Remove the country code part first

  // Check if the first digit of the local number is '0' and remove it
  if (localNumber.startsWith('0')) {
    localNumber = localNumber.slice(1)
  }

  const countryCode = phone.slice(0, 4) // +213
  const part1 = localNumber.slice(0, 3) // 557 or 674 (after removing '0')
  const part2 = localNumber.slice(3, 5) // 11
  const part3 = localNumber.slice(5, 7) // 45
  const part4 = localNumber.slice(7, 9) // 45

  return `(${countryCode}) ${part1}-${part2}-${part3}-${part4}`
}

export const formatPhoneNumberAddress = (phoneNu?: string) => {
  // Vérifie si le numéro commence par +213 ou 213
  if (phoneNu?.startsWith('+2130')) {
    return phoneNu.replace('+2130', '0')
  }
  if (phoneNu?.startsWith('+2130')) {
    return phoneNu.replace('+2130', '0')
  }
  if (phoneNu?.startsWith('+213')) {
    return phoneNu.replace('+213', '0')
  } else if (phoneNu?.startsWith('213')) {
    return phoneNu?.replace('213', '0')
  }
  return phoneNu // Retourne le numéro original s'il ne correspond pas
}
export const formatPhoneNumberLogin = (phoneNu?: string) => {
  if (phoneNu === '') return undefined
  // Vérifie si le numéro commence par +213 ou 213
  const v = phoneNu
    ?.split('')
    .map((char) => (/(\s|\.)/.test(char) ? '' : char))
    .join('')
  if (v?.startsWith('+2130')) {
    return v.replace('+2130', '+213')
  }
  if (v?.startsWith('0')) {
    return v.replace('0', '+213')
  }
  if (v?.startsWith('213')) {
    return v?.replace('213', '+213')
  }
  if (!v?.startsWith('0')) {
    return `+213${v}`
  }
  return v
}
export const calculReductionPart = (price: number, discount: number): number => {
  return ~~(((discount - price) / price) * 100)
}

export const formatNumber = (num: number | string): string => {
  num = Number(num)
  if (num >= 1_000_000_000) {
    return (num / 1_000_000_000).toFixed(1).replace('.0', '') + 'B'
  } else if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1).replace('.0', '') + 'M'
  } else if (num >= 1_000) {
    return (num / 1_000).toFixed(1).replace('.0', '') + 'K'
  }
  return num.toString()
}
export const getFileName = (path: string): string => {
  return path.split('/').pop() || 'unknown'
}
export const getFileType = (path: string): string => {
  return path.split('.').pop() || 'unknown'
}
export const phoneNumberInput = (phone: string) => {
  if (phone.startsWith('+213')) {
    return phone.replace('+213', '0')
  } else {
    return phone
  }
}

export const setSelleAccountToUser = (data: SellerRes) => {
  return {
    id: data.id,
    name: data.name,
    type: data.type,
    mainActivity: data.mainActivity,
    email: data.email,
    phoneNumber: data.phoneNumber,
    fixePhoneNumber: data.fixePhoneNumber,
    status: data.status,
    address: data.address.fullAddress,
    profilePath: data.profilePath,
    coverPath: data.coverPath,
    stores: data.stores,
    wilayaId: data.address.wilaya.id,
    communeId: data.address.commune.id,
    description: data?.description,
  }
}
