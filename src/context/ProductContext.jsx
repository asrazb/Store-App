import { createContext, useContext, useEffect, useState } from 'react'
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

const useProducts = () => {
    // instead of importing useContext and productContext in components that we need products value in,
    //we can import this custom hook
    const products = useContext(productContext);
    return products;
}

export default ProductsProvider;
export { useProducts };