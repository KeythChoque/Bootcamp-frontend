// TODO: Listar los productos de la siguiente rest api: https://dummyjson.com/products. Usando un useState, useEffect.

import { Link } from "react-router"
import { useProducts } from "../hooks/useProducts"

const ProductList = () => {
  const { products,loading } = useProducts()

  //Renderizado condicional
  if(loading){
    return(
      <div>
        Cargando productos...
      </div>
    )
  }

  return (
    <div>
      <h2>Product list</h2>

      <ul>
        {products.map(product => {
          return (
            <li key={product.id}>              
              <h4>{product.title}</h4>
              <p>{product.description}</p>
              <img src={product.thumbnail} />
              <Link to={`/products/${product.id}`}>Ver Mas</Link>
            </li>
          )
        })}
      </ul>

      {/* <pre>{JSON.stringify(products, null, 2)}</pre> Extraer los datos y formatearlos correctamente*/}
    </div>
  )
}

export default ProductList