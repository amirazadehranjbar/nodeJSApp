import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter, Route, Routes} from "react-router";
import {Provider} from "react-redux";
import store from "./redux/store.js";
import ProductsInCategory from "./components/productComponents/ProductsInCategory.jsx";
import RegisterPage from "./pages/user/auth/RegisterPage.jsx";

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
        <BrowserRouter>
            <StrictMode>
                <Routes>
                    <Route path="/" element={<App/>}/>
                    <Route path="/products/:categoryId" element={<ProductsInCategory/>}/>

                    <Route path="/user/register" element={<RegisterPage/>}/>
                </Routes>

            </StrictMode>
        </BrowserRouter>
    </Provider>
)
