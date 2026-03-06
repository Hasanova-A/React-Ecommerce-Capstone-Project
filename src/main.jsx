import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'
import './assets/css/style.css'
import App from './App.jsx'
import { ModeProvider } from './context/ModeProvider.jsx'
import { CartProvider } from 'react-use-cart'
import { Provider } from 'react-redux'
import Store from './store/Store.js'
import supabase from './utils/supabase.js'

import { getCategoryaction } from './tools/actions/categoryAction.js'
import { getProductAction } from './tools/actions/productAction.js'

const store = Store();



const fetchData = async () => {
  const [productResponse, categoryResponse] = await Promise.all([
    supabase.from('SupgorProducrs').select(),
    supabase.from('SupgorCategory').select()
  ])
  
  if (productResponse.error) {
    console.log(productResponse.error);
  } else {
    
      store.dispatch(getProductAction(productResponse.data))
  }


  if (categoryResponse.error) {
    console.log(categoryResponse.error);
  } else {
    
      store.dispatch(getCategoryaction(categoryResponse.data))
  }
}

fetchData();
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
        <ModeProvider>
          <Provider store={store}>
            <App />
          </Provider>
        </ModeProvider>
    </CartProvider>
  </StrictMode>,
)