import React, { useEffect, useState } from 'react';
import { getProducts } from '../services/productServices';
import { toast } from 'react-toastify';

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProductsList();
  }, []);

  const getProductsList = async () => {
    try {
      const response = await getProducts(2);

      setProducts(response);
    } catch (error) {
      toast.error(error.message || 'Failed to load products');
    }
  };

  return (
    <div>
      <h1>Products List</h1>

      <table>
        <thead>
          <tr>
            <th>Brand</th>
            <th>Description</th>
            <th>Category</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.brand}</td>
              <td>{product.description}</td>
              <td>{product.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;