import { ParamCardProps } from '../ItemCard/type'

export interface ListeCardsProps extends ParamCardProps {
  data: any
  loadMore: () => void
  onRefresh: () => void
  isLoading: boolean
  isFetching: boolean
  styles: any
}
