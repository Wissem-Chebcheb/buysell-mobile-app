/* eslint-disable react/prop-types */
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Text, TouchableOpacity, View } from 'react-native'
import colors from '@config/colors'

import { MainStackParamList } from '@Types/global.types'
import { styles } from '../style/index'
import SearchResultScreen from '@screens/SearchResultScreen'
import MessageScreen from '@screens/MessageScreen'
import DiscussionScreen from '@screens/DiscussionScreen/DiscussionScreen'
import NotificationScreen from '@screens/NotificationScreen'
import LanguageScreen from '@screens/LanguageScreen'
import TermConditionScreen from '@screens/TermConditionScreen'
import OrderScreen from '@screens/OrderScreen'
import OrderDetailScreen from '@screens/OrderDetailScreen'
import StoreDetailScreen from '@screens/StoreDetailScreen'
import ProductDetailScreen from '@screens/ProductDetailScreen'
import EditInformationScreen from '@screens/EditInformationScreen'
import ContactScreen from '@screens/ContactScreen'
import TabScreensComponent from '@navigation/screens'
import { useTranslation } from 'react-i18next'
import SellerRegistrationScreen from '@screens/SellerRegistrationScreen'
import VendorTypeSelectionScreen from '@screens/vendor_type_selection_screen'
import SuccessfulEnterpriseRegistrationScreen from '@screens/successful_enterprise_registration_screen'
import AddressesScreen from '@screens/AddressesScreen'
import AddressMutationScreen from '@screens/AddressMutationScreen'
import { useAppSelector } from '@services/redux/hooks'
import ParticularRegisterScreen from '@screens/ParticularRegisterScreen'
import ProfileChoiceScreen from '@screens/profile_choise_screen'
import TopProductScreen from '@screens/TopProductScreen'
import TopStoreScreen from '@screens/TopStoreScreen'
import TopArtisanScreen from '@screens/TopArtisanScreen'
import TopAutoEntScreen from '@screens/TopAutoScreen'
import TopStoreProductScreen from '@screens/TopStoreProductScreen'
import PromoScreen from '@screens/PromoScreen'
import FavoriteScreen from '@screens/FavoriteScreen'

const Stack = createNativeStackNavigator<MainStackParamList>()
const Tab = createBottomTabNavigator<MainStackParamList>()

const TabBarButton = ({
  name,
  props,
  loggedin,
}: {
  name: string
  props: any
  loggedin: boolean
}) => (
  <TouchableOpacity disabled={(name === 'Favoris' || name === 'Cart') && !loggedin} {...props}>
    <View
      style={{
        opacity: (name === 'Favoris' || name === 'Cart') && !loggedin ? 0.5 : 1,
      }}
    >
      {props.children}
    </View>
  </TouchableOpacity>
)
const TabBarLabel = ({ color, label }: { color: string; label: string }) => {
  return <Text style={[styles.tabBarLabel, { color }]}>{label}</Text>
}
// eslint-disable-next-line @typescript-eslint/no-empty-interface
const HomeTabs = () => {
  const { loggedin } = useAppSelector((state) => state.auth)

  const { tabScreens } = TabScreensComponent({ loggedin })

  return (
    <Tab.Navigator
      id="NavID"
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.dark,
      }}
    >
      {tabScreens.map(({ name, component, icon, label }) => (
        <Tab.Screen
          key={name}
          name={name}
          component={component}
          options={{
            tabBarIcon: ({ color, focused }) => icon({ color, focused }),
            tabBarLabel: ({ color }) => <TabBarLabel color={color} label={label} />,
            tabBarButton: (props) => (
              <TabBarButton loggedin={loggedin} name={name} props={props} />
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  )
}

// eslint-disable-next-line no-empty-pattern
const MainNavigator = () => {
  const { t } = useTranslation()
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeTab" component={HomeTabs} options={{ headerShown: false }} />
      <Stack.Screen
        name="SearchResult"
        component={SearchResultScreen}
        options={{ headerBackTitleVisible: false, headerShown: false }}
      />
      <Stack.Screen
        name="StoreDetail"
        component={StoreDetailScreen}
        options={{
          headerBackTitleVisible: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="profileChoice"
        options={{
          headerShown: true,
          headerBackTitleVisible: false,
          title: t('profile.choose_type'),
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
        component={ProfileChoiceScreen}
      />

      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ headerBackTitleVisible: false, headerShown: false }}
      />
      <Stack.Screen
        name="Message"
        component={MessageScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('nav.message'),
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />
      <Stack.Screen
        name="Notification"
        component={NotificationScreen}
        options={{
          title: t('nav.notifications'),
          headerShadowVisible: false,
          headerBackTitleVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />
      <Stack.Screen
        name="Language"
        component={LanguageScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('nav.language'),
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />

      <Stack.Screen
        name="Contact"
        component={ContactScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('nav.contact'),
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />

      <Stack.Screen
        name="AddressScreen"
        component={AddressesScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('profile.delivery_addresses'),
          headerShadowVisible: true,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />
      <Stack.Screen
        name="AddressMutationScreen"
        component={AddressMutationScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('profile.delivery_addresses'),
          headerShadowVisible: true,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />

      <Stack.Screen
        name="EditInformation"
        component={EditInformationScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('nav.edit_info'),
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
        initialParams={{ isSeller: false }}
      />

      <Stack.Screen
        name="vendorTypeSelection"
        component={VendorTypeSelectionScreen}
        options={{
          headerBackTitleVisible: true,
          title: t('profile.be_seller'),
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />

      <Stack.Screen
        name="SuccessfulEnterpriseRegistration"
        component={SuccessfulEnterpriseRegistrationScreen}
        options={{
          headerShown: false,
          headerBackTitleVisible: false,
          headerShadowVisible: false,
          headerTitle: '',
          headerStyle: { backgroundColor: colors.white },
          headerTitleAlign: 'center',
        }}
      />

      <Stack.Screen
        name="SellerRegistration"
        component={SellerRegistrationScreen}
        options={{
          headerBackTitleVisible: false,
          title: 'Seller Information Edit',
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />
      <Stack.Screen
        name="particular"
        component={ParticularRegisterScreen}
        options={{
          title: t('common.particular'),
          headerBackTitleVisible: false,
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />

      <Stack.Screen
        name="TermCondition"
        component={TermConditionScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('nav.terms_condition'),
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />
      <Stack.Screen
        name="Orders"
        component={OrderScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('nav.my_orders'),
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />
      <Stack.Screen
        name="OrderDetail"
        component={OrderDetailScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('nav.order_detail'),
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />
      <Stack.Screen
        name="Favoris"
        component={FavoriteScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="TopStore"
        component={TopStoreScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('home.top_store'),
          headerShadowVisible: true,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />
      <Stack.Screen
        name="TopArtisan"
        component={TopArtisanScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('home.top_artisans'),
          headerShadowVisible: true,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />
      <Stack.Screen
        name="TopAutoEntrepreneur"
        component={TopAutoEntScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('home.top_auto-entrepreneurs'),
          headerShadowVisible: true,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />
      <Stack.Screen
        name="TopProduct"
        component={TopProductScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('home.top_products'),
          headerShadowVisible: true,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />
      <Stack.Screen
        name="TopStoreProduct"
        component={TopStoreProductScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('home.top_products'),
          headerShadowVisible: true,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />
      <Stack.Screen
        name="promo"
        component={PromoScreen}
        options={{
          headerBackTitleVisible: false,
          title: 'Promo de la boutique',
          headerShadowVisible: true,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />
      <Stack.Screen
        name="Discussion"
        component={DiscussionScreen}
        options={{ headerBackTitleVisible: false, headerShown: false }}
      />
    </Stack.Navigator>
  )
}

export default MainNavigator
