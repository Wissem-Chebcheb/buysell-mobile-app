import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import Config from 'react-native-config'

interface SearchSuggestionsState {
  suggestions: string[]
  loading: boolean
  error: string | null
}

const initialState: SearchSuggestionsState = {
  suggestions: [],
  loading: false,
  error: null,
}

// Thunk to fetch suggestions from backend
export const fetchSuggestions = createAsyncThunk(
  'searchSuggestions/fetchSuggestions',
  async (query: string) => {
    const response = await axios.get(
      Config.BASE_URL + `/search/public/products/v2/quick/?query=${query}`
    )
    return response.data.map((item: { title: string }) => item.title)
  }
)

const searchSuggestionsSlice = createSlice({
  name: 'searchSuggestions',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuggestions.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchSuggestions.fulfilled, (state, action) => {
        state.loading = false
        state.suggestions = action.payload
      })
      .addCase(fetchSuggestions.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Failed to fetch suggestions'
      })
  },
})

export default searchSuggestionsSlice.reducer
