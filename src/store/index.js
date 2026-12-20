import { configureStore } from '@reduxjs/toolkit'
import librosReducer from './librosSlice.js'

export const store = configureStore({
  reducer: {
    libros: librosReducer,
  },
})
