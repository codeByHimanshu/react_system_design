import { PRODUCTS_URL } from '../../../shared/services/api/endPoints';
import { getAPI } from '../../../shared/services/api/baseServices';

export async function getProducts(limit) {
  try {
    const url = `${PRODUCTS_URL}?limit=${limit}`;

    const results = await getAPI(url);

    if (!results.products) {
      throw new Error('Products not found');
    }

    return results.products;
  } catch (error) {
    throw error;
  }
}