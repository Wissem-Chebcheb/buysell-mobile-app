import axios from 'axios'
import Config from 'react-native-config'

const axiosInstance = axios.create({
  baseURL: Config.BASE_URL,
  // timeout: 1000,
})

export default axiosInstance
