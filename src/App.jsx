import { HashRouter, Routes, Route } from 'react-router-dom'

// Components Layout
import { Header } from './features/layout/components/Header'
import { Content } from "./features/layout/components/Content"
import { Footer } from './features/layout/components/Footer'

// Components Auth
import { Myaccount } from './features/auth/components/Myaccount'
import { Mybuys } from './features/auth/components/Mybuys'
import { Myfavorites } from './features/auth/components/Myfavorites'

// Components View
import { Article } from './features/view/components/Article'
import { Offers } from './features/view/components/Offers'

// Context
import { UseContextSimple} from "./features/view/hooks/useContext";
import { CartProvider } from "./features/view/hooks/useCart";

// Auth components that were missing
import Mycart from './features/auth/components/Mycart';



function App() {

  return (
    // first provider manages favorites
    <UseContextSimple>
      {/* nested provider for cart state */}
      <CartProvider>
        <HashRouter>

          <Header />

          <Routes>
            <Route path='/' element={<Content />} />
            <Route path='/articles' element={<Article />} />
            <Route path='/offers' element={<Offers />} />
            <Route path='/myaccount' element={<Myaccount />} />
            <Route path='/mybuys' element={<Mybuys />} />
            <Route path='/myfavorites' element={<Myfavorites />} />
            {/* nueva ruta para ver el carrito */}
            <Route path='/cart' element={<Mycart />} />
          </Routes>

          <Footer />

        </HashRouter>
      </CartProvider>
    </UseContextSimple>
  )
}

export default App
