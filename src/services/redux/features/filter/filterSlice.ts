// filterSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { FilterTypeProps } from '@Types/global.types'

const initialState: FilterTypeProps = {
  wilaya: [''],
  sellerType: [],
  statut: [1, 0, 0],
  minPrice: '',
  maxPrice: '',
  query: '',
  order: 'ASC',
  category: [],
}

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setFilterData: (state, action: PayloadAction<Partial<FilterTypeProps>>) => {
      return { ...state, ...action.payload }
    },
    resetFilterData: () => initialState,
    resetSearch: (state) => {
      state.query = ''
    },
  },
})

export const { setFilterData, resetFilterData, resetSearch } = filterSlice.actions
export default filterSlice.reducer
