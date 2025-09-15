import { configureStore, isRejectedWithValue } from '@reduxjs/toolkit'
import authReducer from './features/auth/authSlice'
import enterpriseReducer from './features/enterprise/enterpriseSlice'
import sellerReducer from './features/seller/sellerSlice'
import filterReducer from './features/filter/filterSlice'
import logoutReducer from './features/logout/logoutSlice'
import userReducer from './features/user/userSlice'
import overlayReducer from './features/overlay/overlaySlice'
import { userApiSlice } from './features/user/userApi'
import AsyncStorage from '@react-native-async-storage/async-storage'
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'
import { enterpriseApiSlice } from './features/enterprise/enterpriseApi'
import { homeApiSlice } from './features/home/homeApi'
import { redirectApiSlice } from './features/redirect/redirectApi'
import { particularApiSlice } from './features/particular/particularApi'
import { sellerApiSlice } from './features/seller/sellerApi'
import { autoEntrepreneurApiSlice } from './features/autoEntrepreneur/autoEntrepreneurApi'
import { activitiesApiSlice } from './features/activities/activitiesApi'
import { authApiSlice } from './features/auth/authApi'
import { documentApiSlice } from './features/document/documentApi'
import { citiesApiSlice } from './features/cities/citiesApi'
import { artisanApiSlice } from './features/artisan/artisanApi'
import { productApiSlice } from './features/product/productApi'
import { reclamationReportApiSlice } from './features/reclamationReport/reclamationReportApi'
import { commentApiSlice } from './features/comment/commentApi'
import { shoppingCartApiSlice } from './features/shoppingCart/shoppingCartApi'
import { orderApiSlice } from './features/order/orderApi'
import { streamApiSlice } from './features/stream/streamApi'
import { searchApiSlice } from './features/search/searchApi'
import { reviewApiSlice } from './features/review/reviewApi'
import { addressApiSlice } from './features/address/addressApi'
import { companyApiSlice } from './features/deliveryCompany/companyApi'
import { sellerDeliveryCompanyApiSlice } from './features/sellerDeliveryCompany/sellerDeliveryCompanyApi'
import { personalDeliveryApiSlice } from './features/PersonalDelivery/PersonalDeliveryApi'
import searchSuggestionsReducer from './features/product/productSlice'

const authPersistConfig = {
  key: 'auth',
  storage: AsyncStorage,
}

const userPersistConfig = {
  key: 'user',
  storage: AsyncStorage,
}

const authPersistReducer = persistReducer(authPersistConfig, authReducer)
const userPersistReducer = persistReducer(userPersistConfig, userReducer)
const handleUnauthorizedMiddleware = (store) => (next) => (action) => {
  if (isRejectedWithValue(action) && action.payload?.status === 401) {
  }

  return next(action)
}

const middlewares = [
  authApiSlice.middleware,
  homeApiSlice.middleware,
  addressApiSlice.middleware,
  companyApiSlice.middleware,
  sellerDeliveryCompanyApiSlice.middleware,
  personalDeliveryApiSlice.middleware,
  userApiSlice.middleware,
  particularApiSlice.middleware,
  enterpriseApiSlice.middleware,
  sellerApiSlice.middleware,
  autoEntrepreneurApiSlice.middleware,
  activitiesApiSlice.middleware,
  documentApiSlice.middleware,
  citiesApiSlice.middleware,
  artisanApiSlice.middleware,
  productApiSlice.middleware,
  reclamationReportApiSlice.middleware,
  commentApiSlice.middleware,
  shoppingCartApiSlice.middleware,
  orderApiSlice.middleware,
  searchApiSlice.middleware,
  reviewApiSlice.middleware,
  streamApiSlice.middleware,
]

// if (__DEV__) {
//   const createDebugger = require('redux-flipper').default;
//   middlewares.push(createDebugger());
// }
export const store = configureStore({
  reducer: {
    searchSuggestions: searchSuggestionsReducer,
    auth: authPersistReducer,
    enterprise: enterpriseReducer,
    seller: sellerReducer,
    user: userPersistReducer,
    isSeller: userReducer,
    overlay: overlayReducer,
    filter: filterReducer,
    logoutBottom: logoutReducer,
    [homeApiSlice.reducerPath]: homeApiSlice.reducer,
    [authApiSlice.reducerPath]: authApiSlice.reducer,
    [addressApiSlice.reducerPath]: addressApiSlice.reducer,
    [companyApiSlice.reducerPath]: companyApiSlice.reducer,
    [sellerDeliveryCompanyApiSlice.reducerPath]: sellerDeliveryCompanyApiSlice.reducer,
    [personalDeliveryApiSlice.reducerPath]: personalDeliveryApiSlice.reducer,
    [userApiSlice.reducerPath]: userApiSlice.reducer,
    [enterpriseApiSlice.reducerPath]: enterpriseApiSlice.reducer,
    [activitiesApiSlice.reducerPath]: activitiesApiSlice.reducer,
    [documentApiSlice.reducerPath]: documentApiSlice.reducer,
    [artisanApiSlice.reducerPath]: artisanApiSlice.reducer,
    [citiesApiSlice.reducerPath]: citiesApiSlice.reducer,
    [productApiSlice.reducerPath]: productApiSlice.reducer,
    [reclamationReportApiSlice.reducerPath]: reclamationReportApiSlice.reducer,
    [shoppingCartApiSlice.reducerPath]: shoppingCartApiSlice.reducer,
    [orderApiSlice.reducerPath]: orderApiSlice.reducer,
    [searchApiSlice.reducerPath]: searchApiSlice.reducer,
    [reviewApiSlice.reducerPath]: reviewApiSlice.reducer,
    [redirectApiSlice.reducerPath]: redirectApiSlice.reducer,
    [sellerApiSlice.reducerPath]: sellerApiSlice.reducer,
    [autoEntrepreneurApiSlice.reducerPath]: autoEntrepreneurApiSlice.reducer,
    [streamApiSlice.reducerPath]: streamApiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(middlewares),
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch
