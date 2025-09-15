import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Text, TouchableOpacity } from 'react-native'
import colors from '@config/colors'
import { SellerStackParamList } from '@Types/global.types'
import { styles } from '../style/index'
import { ArrowLeft } from 'lucide-react-native'
import NotificationScreen from '@screens/NotificationScreen'
import MessageScreen from '@screens/seller/MessageScreen'
import DiscussionScreen from '@screens/DiscussionScreen/DiscussionScreen'
import ProductSellerDetailScreen from '@screens/seller/ProductSellerDetail'
import EditProduct from '@screens/seller/EditProduct'
import StoreSellerDetailScreen from '@screens/seller/StoreSellerDetailScreen'
import LanguageScreen from '@screens/LanguageScreen'
import TermConditionScreen from '@screens/TermConditionScreen'
import ContactScreen from '@screens/ContactScreen'
import OrderDetailScreen from '@screens/seller/OrderDetailScreen'
import TabScreensComponent from '@navigation/screens'
import { useTranslation } from 'react-i18next'
import TaskScreen from '@screens/seller/TaskScreen/TaskScreen'
import SellerRegistrationScreen from '@screens/SellerRegistrationScreen'
import CustomerScreen from '@screens/seller/CustomersScreen'
import Toast from 'react-native-toast-message'
import { useAppSelector } from '@services/redux/hooks'
import { t } from 'i18next'
import PreviewProductScreen from '@components/OffreWizard/components/ProductDetailScreen'
import ViewOffreScreen from '@screens/seller/ViewOffreScreen'
import ParticularRegisterScreen from '@screens/ParticularRegisterScreen'
import ParticularEditScreen from '@screens/ParticularEditScreen'
import SuccessfulEnterpriseRegistrationScreen from '@screens/successful_enterprise_registration_screen'
import OrdersCustomerScreen from '@screens/seller/OrdersCustomerScreen'
import VendorTypeSelectionScreen from '@screens/vendor_type_selection_screen'
import DeliveryScreen from '@screens/seller/DeliveryScreen/DeliveryScreen'
import DeliveryMutationScreen from '@screens/seller/DeliveryMutationScreen'
import DeliveryPersonalMutationScreen from '@screens/seller/DeliveryPersonalMutationScreen'
import DeliveryPricingScreen from '@screens/seller/DeliveryPricingScreen'
import { useGetProductForSellerQuery } from '@services/redux/features/product/productApi'
import { exit } from '@utils/general'
const Stack = createNativeStackNavigator<SellerStackParamList>()
const Tab = createBottomTabNavigator<SellerStackParamList>()
// eslint-disable-next-line @typescript-eslint/no-empty-interface

const TabBarLabel = ({
  color,
  label,
  focused,
}: {
  color: string
  label: string
  focused: boolean
}) => {
  return (
    <Text
      style={[styles.tabBarLabel, { color: color }, focused && { fontFamily: 'Inter-Medium' }]}
    >
      {label}
    </Text>
  )
}
const HeaderLeft = ({ navigation }: { navigation: any }) => (
  <TouchableOpacity style={{ paddingLeft: 16 }} onPress={() => exit(navigation)}>
    <ArrowLeft size={24} color={colors.drak} />
  </TouchableOpacity>
)
const SellerTabs = ({ navigation }: { navigation: any }) => {
  const { loggedin } = useAppSelector((state) => state.auth)
  const { sellerTabScreens } = TabScreensComponent({ loggedin })
  const userState = useAppSelector((state) => state.user)
  const { data: productsStore } = useGetProductForSellerQuery(
    { id: userState.data?.seller?.stores?.[0]?.id, page: 1 },
    { refetchOnMountOrArgChange: true }
  )
  const handleAddOfferPress = (event: any) => {
    event.preventDefault()
    const sellerStatus = userState.data?.seller?.status ?? ''

    if (sellerStatus !== 'validated' && productsStore?.totalCount === 5) {
      Toast.show({
        type: 'error',
        text1: t('product.add_msg'),
        visibilityTime: 4000,
      })
      return
    }

    navigation.navigate('AddOffer')
  }
  return (
    <Tab.Navigator
      screenOptions={{
        headerStatusBarHeight: 0,
        tabBarHideOnKeyboard: true,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.dark,
      }}
    >
      {sellerTabScreens.map(({ name, component, icon, label, headerShown, title }) => (
        <Tab.Screen
          key={name}
          name={name}
          listeners={name === 'AddOffer' ? { tabPress: handleAddOfferPress } : {}}
          component={component}
          options={({ navigation }) => ({
            tabBarIcon: ({ color, focused }) => icon({ color, focused }),
            tabBarLabel: (props) => (
              <TabBarLabel color={props.color} focused={props.focused} label={label} />
            ),
            headerShown: headerShown,
            headerTitleAlign: 'center',
            headerShadowVisible: false,
            headerTitleStyle: {
              fontSize: 16,
              fontFamily: 'Inter-Bold',
            },
            headerStyle: {
              backgroundColor: colors.white,
            },
            headerTintColor: colors.drak,
            title: title,
            headerLeft: () => <HeaderLeft navigation={navigation} />,
          })}
        />
      ))}
    </Tab.Navigator>
  )
}

// eslint-disable-next-line no-empty-pattern
const SellerNavigator = () => {
  const { t } = useTranslation()

  return (
    <Stack.Navigator>
      <Stack.Screen name="SellerTab" component={SellerTabs} options={{ headerShown: false }} />
      <Stack.Screen
        name="ViewOffre"
        component={ViewOffreScreen}
        options={{
          title: "Consulter l'offre",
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
        options={{
          title: t('profile.certify'),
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
        name="vendorTypeSelection"
        component={VendorTypeSelectionScreen}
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
        name="editParticular"
        component={ParticularEditScreen}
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
        name="StoreSellerDetail"
        component={StoreSellerDetailScreen}
        options={{
          headerBackTitleVisible: false,
          title: 'Store',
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
        name="ProductSellerDetail"
        component={ProductSellerDetailScreen}
        options={{
          headerBackTitleVisible: false,
          title: 'Détails de l’offre',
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
        name="Tasks"
        component={TaskScreen}
        options={{
          headerBackTitleVisible: false,
          title: 'Tâches',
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
        name="Customers"
        component={CustomerScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('dashboard.clients'),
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
        name="OrderSellerDetail"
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
        name="SellerCustomerOrders"
        component={OrdersCustomerScreen}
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
        name="Preview"
        component={PreviewProductScreen}
        options={{
          headerBackTitleVisible: false,
          title: 'Aperçu',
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
        name="Language"
        component={LanguageScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('profile.language'),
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
          title: 'Aide et contacts',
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
        name="SellerRegistration"
        component={SellerRegistrationScreen}
        options={{
          headerBackTitleVisible: false,
          title: 'Modifer Informations',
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
          title: t('common.terms_and_conditions'),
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
        name="EditProduct"
        component={EditProduct}
        options={{
          headerBackTitleVisible: false,
          title: t('common.modify_offer'),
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
        name="Message"
        component={MessageScreen}
        options={{
          headerBackTitleVisible: false,
          title: 'Messagerie',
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
          headerBackTitleVisible: false,
          title: t('nav.notifications'),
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
        name="Delivery"
        component={DeliveryScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('delivery.delivery_methods'),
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
        name="DeliveryMutation"
        component={DeliveryMutationScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('delivery.add_delivery_company'),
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
        name="DeliveryPersonalMutation"
        component={DeliveryPersonalMutationScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('delivery.add_personal_delivery'),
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
        name="DeliveryPricing"
        component={DeliveryPricingScreen}
        options={{
          headerBackTitleVisible: false,
          title: t('delivery.rate_grid'),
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
        name="Discussion"
        component={DiscussionScreen}
        options={{ headerBackTitleVisible: false, headerShown: false }}
      />
    </Stack.Navigator>
  )
}

export default SellerNavigator
