import React from "react";

function DisplayProducts({ product, viewPrice }) {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
        <div className="px-6 py-4 border-b bg-gray-50">
          <h1 className="text-2xl font-bold text-gray-800">
            Product Details
          </h1>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                  Brand
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                  Description
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                  Category
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-t hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium text-gray-800">
                  {product.brand}
                </td>

                <td className="px-6 py-4 text-gray-600 max-w-md">
                  {product.description}
                </td>

                <td className="px-6 py-4">
                  <span className="px-3 py-1 text-sm font-medium bg-blue-100 text-blue-700 rounded-full">
                    {product.category}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <button
                    onClick={() => viewPrice(product.price)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition duration-200"
                  >
                    View Price
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DisplayProducts;