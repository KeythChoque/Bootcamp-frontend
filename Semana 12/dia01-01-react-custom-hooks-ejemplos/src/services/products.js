export const fetchProducts = async () => {
  const response = await fetch('https://dummyjson.com/products?delay=1000') //delay es para retardar el tiempo de carga

  return await response.json()
}