import { createContext, useEffect, useState } from 'react'
import api from '../services/config';

const productContext = createContext();

function ProductsProvider({ children }) {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setProducts(await api.get("/products"));
            }
            catch {
                console.log(error.message)
            }
        };

        fetchProducts();
    }, []);

    return (
        <productContext.Provider value={products}>
            {children}
        </productContext.Provider>
    )
}

export default ProductsProvider