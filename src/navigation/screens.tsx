/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { useTranslation } from 'react-i18next'
import HomeScreen from '@screens/home_page'
import ProfileScreen from '@screens/profile_screen'
import CategoryScreen from '@screens/CategoryScreen/CategoryScreen'
import CartScreen from '@screens/CartScreen'
import colors from '@config/colors'
import {
  ShoppingCart,
  LayoutGrid,
  Home,
  Plus,
  Package2,
  AlignJustify,
  UserRound,
  Play,
} from 'lucide-react-native'

import { SellerTabScreen, TabScreen } from '@Types/global.types'
import { Pressable, View } from 'react-native'
import AddOfferScreen from '@screens/seller/AddOfferScreen'
import DashboardScreen from '@screens/seller/DashboardScreen'
import ProductListScreen from '@screens/seller/ProductListScreen'
import { walkthroughable } from 'react-native-copilot'
import OrderScreen from '@screens/seller/OrderScreen'
import { Seller, Client } from '@components/ProfileIcon'
import StreamScreen from '@screens/StreamScreen'

const WalkthroughableView = walkthroughable(Pressable)

const TabScreensComponent = ({ loggedin }: { loggedin: boolean }) => {
  const { t } = useTranslation()
  const tabScreens: TabScreen[] = [
    {
      name: 'Home',
      component: HomeScreen,
      icon: ({ color, focused }) => (
        <Home
          size={24}
          strokeWidth={1.5}
          color={focused ? colors.white : color}
          fill={focused ? color : 'none'}
        />
      ),
      label: t('nav.home'),
    },
    {
      name: 'Category',
      component: CategoryScreen,
      icon: ({ color, focused }) => (
        <LayoutGrid
          size={24}
          color={color}
          strokeWidth={1.5}
          fill={focused ? color : 'none'}
        />
      ),
      label: t('nav.categories'),
    },
    {
      name: 'Stream',
      component: StreamScreen,
      icon: ({ color, focused }) => (
        <Play size={24} color={color} strokeWidth={1.5} fill={focused ? color : 'none'} />
      ),
      label: t('nav.video'),
    },
    {
      name: 'Cart',
      component: CartScreen,
      icon: ({ color, focused }) => (
        <ShoppingCart
          size={24}
          color={color}
          strokeWidth={1.5}
          fill={loggedin && focused ? color : 'none'}
        />
      ),
      label: t('nav.cart'),
    },
    {
      name: 'Profile',
      component: ProfileScreen,
      icon: ({ color, focused }) =>
        loggedin ? (
          <Seller />
        ) : (
          <UserRound
            size={24}
            color={color}
            strokeWidth={1.5}
            fill={loggedin && focused ? color : 'none'}
          />
        ),
      label: t('nav.account'),
    },
  ]

  const sellerTabScreens: SellerTabScreen[] = [
    {
      name: 'Home',
      component: DashboardScreen,
      icon: ({ color, focused }) => (
        <Home
          size={24}
          style={{ margin: 0 }}
          color={focused ? colors.white : color}
          fill={focused ? color : 'none'}
          strokeWidth={1.5}
        />
      ),
      label: t('nav.home'),
      headerShown: false,
    },
    {
      name: 'ProductList',
      component: ProductListScreen,
      icon: ({ color, focused }) => (
        <AlignJustify
          size={24}
          color={color}
          strokeWidth={2}
          fill={focused ? color : 'none'}
        />
      ),
      label: t('nav.offers'),
      headerShown: false,
    },
    {
      name: 'AddOffer',
      component: AddOfferScreen,
      icon: () => (
        <View
          style={{
            backgroundColor: colors.primary,
            borderRadius: 50,
            padding: 8,
          }}
        >
          <Plus size={24} color={colors.white} strokeWidth={2} />
        </View>
      ),
      label: '',
      isAddOfferTab: true,
      headerShown: false,
      // title: t('seller_offers.add_offer'),
    },
    {
      name: 'Orders',
      component: OrderScreen,
      icon: ({ color, focused }) => (
        <Package2
          size={24}
          color={color}
          strokeWidth={1.5}
          fill={focused ? colors.white : 'none'}
        />
      ),
      label: t('nav.orders'),
      headerShown: false,
    },
    {
      name: 'Profile',
      component: ProfileScreen,
      icon: ({ color, focused }) => (
        <Client color={color} focused={focused} WalkthroughableView={WalkthroughableView} />
      ),
      label: t('nav.account'),
      headerShown: false,
    },
  ]

  return { tabScreens, sellerTabScreens }
}

export default TabScreensComponent
