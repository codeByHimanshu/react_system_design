import React, { useEffect, useState } from "react";
import { getProducts } from "../services/productServices";
import { toast } from "react-toastify";
import DisplayProducts from "./DisplayProducts";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProductsList();
  }, []);

  const getProductsList = async () => {
    try {
      const response = await getProducts(10);

      setProducts(response);
    } catch (error) {
      toast.error(error.message || "Failed to load products");
    }
  };

  const getPrice = (price) => {
    console.log(price);
    alert(price);
  }

  return (
    <div>
      {products.map((product) => (
        <DisplayProducts
         key={product.id} 
        product={product} 
        viewPrice={getPrice}
        />

      ))}
    </div>
  );
}

export default Products;
