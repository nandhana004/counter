import { configureStore } from "@reduxjs/toolkit";
import counterSlice from './counterSlice'
// define logic to create redux store
// store inte ullil state irikunath reducers inte ullil ahn
const counterStore = configureStore({
 reducer:{
     counterReducer:counterSlice
 }
})
export default counterStore