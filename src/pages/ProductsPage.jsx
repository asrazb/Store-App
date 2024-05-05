import React from 'react'
import { useProducts } from "../context/ProductContext"

import Styles from "./ProductsPage.module.css";
import Card from '../components/Card';
import Loader from '../components/Loader';

function ProductsPage() {

  const products = useProducts();

  return (
    <div className={Styles.container}>
      <div className={Styles.products}>
        {!products.length && <Loader /> }
        {products.map((product) =>
          <Card key={product.id} data={product} />
        )}
      </div>
      <div>Sidebar</div>

    </div>
  )
}

export default ProductsPage