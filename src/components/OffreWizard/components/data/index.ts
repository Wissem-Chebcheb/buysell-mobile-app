import Hint0Img from '@assets/png/hint0.png'
import Hint1Img from '@assets/png/hint1.png'
import Hint2Img from '@assets/png/hint2.png'
import Hint3Img from '@assets/png/hint3.png'
import Hint4Img from '@assets/png/hint4.png'
import Hint5Img from '@assets/png/hint5.jpg'
import { t } from 'i18next'

export const tipsData = [
  {
    id: '0',
    imageSource: Hint0Img,
    title: t('hint.add_single_video'),
    description: t('hint.video_limit_note'),
  },
  {
    id: '1',
    imageSource: Hint1Img,
    title: t('hint.include_details'),
    description: t('hint.show_condition'),
  },
  {
    id: '2',
    imageSource: Hint2Img,
    title: t('hint.show_all_angles'),
    description: t('hint.use_multiple_photos'),
  },
  {
    id: '3',
    imageSource: Hint3Img,
    title: t('hint.find_simple_background'),
    description: t('hint.highlight_item'),
  },
  {
    id: '4',
    imageSource: Hint4Img,
    title: t('hint.use_natural_light'),
    description: t('hint.find_natural_light'),
  },
  {
    id: '5',
    imageSource: Hint5Img,
    title: t('hint.avoid_blurry_photos'),
    description: t('hint.capture_clear_images'),
  },
]
