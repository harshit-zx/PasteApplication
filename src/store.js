import { configureStore } from '@reduxjs/toolkit'
import pasteReducer from './redux/pasteSlice'   // ✅ import reducer

export default configureStore({
  reducer: {
    paste: pasteReducer,
  },
})
