import React, { useState } from 'react'
import colors from '@config/colors'
import {
  Mail,
  Package,
  FileCheck2,
  LogOut,
  UserRound,
  FileText,
  CircleHelp,
  Globe,
  UserRoundCogIcon,
  MapPin,
  LogIn,
  ShieldCheckIcon,
  Heart,
  Truck,
} from 'lucide-react-native'
import { useTranslation } from 'react-i18next'
import { SellerTypeEnum } from '@Types/supplier.types'
const ProfileItemsComponent = ({
  isSeller,
  loggedin,
  sellerType,
}: {
  isSeller: boolean
  loggedin?: boolean
  sellerType?: string
}) => {
  const { t } = useTranslation()
  const [openModalStoreDisabled, setOpenModalStoreDisabled] = useState(false)
  const showModalStoreDisabled = () => setOpenModalStoreDisabled(true)
  const closeModalStoreDisabled = () => setOpenModalStoreDisabled(false)

  const profileItems1 = [
    {
      id: 1,
      icon: <Mail size={24} color={colors.primary} />,
      text: t('profile.messages'),
      src: 'Message',
    },
    {
      id: 2,
      icon: <Package size={24} color={colors.primary} />,
      text: t('profile.my_orders'),
      src: 'Orders',
    },
    // {
    //   id: 3,
    //   icon: <FileCheck2 size={24} color={colors.disabled} />,
    //   text: t('profile.my_quotes'),
    //   src: 'Home',
    //   disabled: true,
    // },
    {
      id: 4,
      icon: <MapPin size={24} color={colors.primary} />,
      text: t('profile.delivery_addresses'),
      src: 'AddressScreen',
    },
    {
      id: 5,
      icon: <Heart size={24} color={colors.primary} />,
      text: t('nav.favourites'),
      src: 'Favoris',
    },
  ]
  const getSourceOfSellerInformation = () => {
    if (!isSeller) {
      return 'EditInformation'
    } else if (isSeller && sellerType !== SellerTypeEnum.PARTICULAR) {
      return 'SellerRegistration'
    } else {
      return 'editParticular'
    }
  }
  let profileItems2 = [
    ...(isSeller
      ? [
          {
            id: 0,
            icon: <Truck size={24} color={colors.primary} />,
            text: t('delivery.delivery_methods'),
            src: 'Delivery',
            props: { isSeller: true },
          },
        ]
      : []),
    {
      id: 1,
      icon: <UserRound size={24} color={colors.primary} />,
      text: isSeller ? t('profile.seller_professional_info') : t('profile.personnal_info'),
      src: getSourceOfSellerInformation(),
      props: { fromWithinProfile: loggedin, editInfo: true },
    },
    ...(isSeller && sellerType !== SellerTypeEnum.PARTICULAR
      ? [
          {
            id: 2,
            icon: <UserRoundCogIcon size={24} color={colors.primary} />,
            text: t('profile.seller_fiscale_info'),
            src: 'SellerRegistration',
            props: { chosenFiscale: true, fromWithinProfile: true, editFiscale: true },
          },
        ]
      : []),
    ...(isSeller && sellerType === SellerTypeEnum.PARTICULAR
      ? [
          {
            id: 55,
            icon: <ShieldCheckIcon size={24} color={colors.primary} />,
            text: t('profile.certify'),
            src: 'vendorTypeSelection',
            props: { certify: true, fromWithinProfile: false },
          },
        ]
      : []),
    {
      id: 3,
      icon: <Globe size={24} color={colors.primary} />,
      text: t('profile.language'),
      src: 'Language',
    },
    {
      id: 4,
      icon: <CircleHelp size={24} color={colors.primary} />,
      text: t('profile.help_contact'),
      src: 'Contact',
    },
    // {
    //   id: 5,
    //   icon: <FileText size={24} color={colors.primary} />,
    //   text: t('profile.terms_conditions'),
    //   src: 'TermCondition',
    // },
  ]
  profileItems2 = loggedin
    ? profileItems2
    : profileItems2.filter((item) => ![0, 1, 2].includes(item.id))
  profileItems2 =
    sellerType !== SellerTypeEnum.PARTICULAR
      ? profileItems2
      : profileItems2.filter((item) => item.id !== 2)
  // loginItem
  const loginItem = {
    id: 6,
    icon: <LogIn size={24} color={colors.primary} />,
    text: t('profile.login'),
    src: 'Welcome',
  }
  if (!loggedin) {
    profileItems2 = profileItems2.concat(loginItem)
  }
  const profileItems3 = [
    {
      id: 1,
      icon: <UserRound size={24} color={colors.primary} />,
      text: t('profile.be_seller'),
      src: 'vendorTypeSelection',
      // props: { fromWithinProfile: true },
    },
  ]

  const profileItems4 = [
    {
      id: 1,
      icon: <LogOut size={24} color={colors.notificationColor} />,
      text: t('profile.logout'),
      src: 'Home',
    },
  ]

  return {
    profileItems1,
    profileItems2,
    profileItems3,
    profileItems4,
    closeModalStoreDisabled,
    showModalStoreDisabled,
    openModalStoreDisabled,
  }
}

export default ProfileItemsComponent
