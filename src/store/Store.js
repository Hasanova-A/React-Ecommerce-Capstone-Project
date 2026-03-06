import { combineReducers, createStore } from "redux"


import { productReducer } from "../tools/reducers/productReducer";
import { categoryReducer } from "../tools/reducers/categoryReducer";





const Store =()=>{
    const store = createStore(combineReducers({
        product: productReducer,
        category: categoryReducer  
    }))

    return store
}


export default Store;