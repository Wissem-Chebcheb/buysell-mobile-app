import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { setFilterData } from '@services/redux/features/filter/filterSlice'
import { fetchSuggestions } from '@services/redux/features/product/productSlice'
import { useAppDispatch, useAppSelector } from '@services/redux/hooks'
import { t } from 'i18next'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

interface FormValues {
  search: string
}

export const useMainHeaderPresenter = ({
  navigation,
}: {
  navigation: NavigationProp<ParamListBase>
}) => {
  const { control, handleSubmit, watch, setValue } = useForm<FormValues>()
  const dispatch = useAppDispatch()
  const { suggestions, loading, error } = useAppSelector((state) => state.searchSuggestions)
  const searchValue = watch('search')

  useEffect(() => {
    if (searchValue) {
      dispatch(fetchSuggestions(searchValue))
    }
  }, [searchValue, dispatch])

  const validateSearch = (value: string) => {
    const trimmedValue = value.trim()
    return trimmedValue.length > 0 || t('common.invalid_search')
  }

  const onSubmit = async (data: FormValues) => {
    setValue('search', '')
    await dispatch(fetchSuggestions(''))
    dispatch(setFilterData({ query: data.search }))
    navigation.navigate('SearchResult', {
      query: data.search,
    })
  }

  const handleSelectItem = (item: string, onChange: (value: string) => void) => {
    onChange(item)
    handleSubmit(onSubmit)()
  }

  return {
    handleSubmit,
    onSubmit,
    control,
    validateSearch,
    suggestions,
    handleSelectItem,
    loading,
    error,
  }
}
