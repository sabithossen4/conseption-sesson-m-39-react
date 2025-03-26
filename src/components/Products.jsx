import React, { useEffect, useState } from 'react';

const Products = () => {
const [products, setProducts] = useState([]);
const [isLoading, setIsLoading] = useState(false);
const [isError, setIsError] = useState("");



useEffect(() => {
  setIsLoading(true)
  fetch("https://jsonplaceholder.typicode.com/albums")
  .then(res => res.json())
  .then(data => {
    console.log(data);
    setProducts(data);
    setIsLoading(false);

  }).catch((error) => {
    console.log(error)
    setIsError(error.message)
    setIsLoading(false)
    
  });

}, []);

console.log(products)

  return (
    <div>
      {isLoading && <div>Loading...</div>}
      {isError && <div>Error : {isError} </div>}
      Hello : 
    </div>
  );
};

export default Products;