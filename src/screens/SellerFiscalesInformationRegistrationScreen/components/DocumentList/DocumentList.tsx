import React, { useCallback } from 'react'
import { View, ActivityIndicator, TouchableOpacity } from 'react-native'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import RNFS from 'react-native-fs'
import { DocumentListEntity } from '@Types/document.types'
import AppText from '@components/basic/app_text'
import { styles } from './style'
import colors from '@config/colors'
import { useAppSelector } from '@services/redux/hooks'
import Config from 'react-native-config'
import FileViewer from 'react-native-file-viewer'
import { t } from 'i18next'
import Animated, { FadeInUp } from 'react-native-reanimated'
import { logError } from '@utils/firebase'

interface DocumentListProps {
  documentList: DocumentListEntity[]
  sellerDocumentsIsLoading: boolean
  allowedToEdit: boolean
  confirmBottomSheetRef: any
  deleteDocumentIdState: string
  setDeleteDocumentIdState: React.Dispatch<React.SetStateAction<string>>
  deleteDocumentIsLoading: boolean
}
type ReadonlyDocumentListProps = Readonly<DocumentListProps>

export default function DocumentList(props: ReadonlyDocumentListProps) {
  const tokens = useAppSelector((state) => state.auth.tokens)

  const getDocumentIcon = useCallback((type: string) => {
    if (type.includes('pdf')) {
      return { icon: 'file-pdf-box', color: colors.cold_red }
    } else if (type.includes('image')) {
      return { icon: 'image-outline', color: colors.primary }
    } else {
      return { icon: 'file-outline', color: '#555' }
    }
  }, [])

  const handleDocumentPress = useCallback(
    async (document: DocumentListEntity) => {
      try {
        const url = `${Config.BASE_URL}/${document.path}`
        function getUrlExtension(url: string) {
          return url.split(/[#?]/)[0].split('.').pop().trim()
        }

        const extension = getUrlExtension(url)

        // Feel free to change main path according to your requirements.
        const localFile = `${RNFS.DocumentDirectoryPath}/${document.name}.${extension}`
        const options = {
          fromUrl: url,
          toFile: localFile,
        }
        RNFS.downloadFile(options)
          .promise.then(() => FileViewer.open(localFile))
          .then(() => {
            // success
          })
          .catch((error) => {
            logError(error)
            // error
          })
      } catch (error) {
        logError(error)
      }
    },
    [tokens]
  )

  if (props.sellerDocumentsIsLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <AppText text={t('alerts.loading_doc')} style={styles.loadingText} />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      {props.documentList.map((document) => (
        <Animated.View
          key={document.id}
          entering={FadeInUp.delay(500).duration(600).springify().damping(10)}
        >
          <TouchableOpacity
            style={[
              styles.documentContainer,
              props.allowedToEdit && styles.editableDocumentContainer,
            ]}
            onPress={() => handleDocumentPress(document)}
          >
            <View style={styles.iconContainer}>
              <Icon
                name={getDocumentIcon(document.type).icon}
                size={24}
                color={getDocumentIcon(document.type).color}
              />
              <AppText text={document.name} style={styles.documentName} />
              {props.deleteDocumentIsLoading &&
                props.deleteDocumentIdState === document.id && (
                  <ActivityIndicator size="small" color={colors.primary} />
                )}
            </View>
            {props.allowedToEdit && (
              <TouchableOpacity
                onPress={() => {
                  props.setDeleteDocumentIdState(document.id)
                  props.confirmBottomSheetRef.current.snapToIndex(0)
                }}
              >
                <Icon name="delete" size={24} color={colors.hot_red} />
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        </Animated.View>
      ))}
    </View>
  )
}
