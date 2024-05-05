import React from 'react'
import { useProducts } from "../context/ProductContext"

import Styles from "./ProductsPage.module.css";

function ProductsPage() {

  const products = useProducts();

  return (
    <div className={Styles.container}>
      <div className={Styles.products}>
        {!products.length && <p>Loading...</p>}
        {products.map((product) =>
          <li key={product.id}>
            <p>{product.title}</p>
          </li>
        )}
      </div>
      <div>Sidebar</div>

    </div>
  )
}

export default ProductsPage