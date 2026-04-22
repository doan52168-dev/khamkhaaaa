import {configureStore} from "@reduxjs/toolkit"
import SanPhamReducer from "../reducers/SanPhamReducer"
const store = configureStore({
    reducer: {
        sanPham: SanPhamReducer
    }
})
export default store