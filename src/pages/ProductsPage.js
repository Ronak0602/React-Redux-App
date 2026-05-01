import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, deleteProduct, addProduct, updateProduct } from '../redux/productSlice';

function ProductsPage() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">Products</h1>

      {/* Add Product Form */}
      <div className="bg-white p-4 rounded-lg shadow mb-6 flex gap-4">
        <input
          type="text"
          placeholder="Product Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded w-full outline-none focus:border-blue-500"
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 rounded w-full outline-none focus:border-blue-500"
        />
        <button
          onClick={() => {
            dispatch(addProduct({ id: Date.now(), title, price }));
            setTitle('');
            setPrice('');
          }}
          className="bg-blue-600 text-white px-6 rounded hover:bg-blue-700"
        >
          Add
        </button>
      </div>

      {/* Total Records */}
      <p className="mb-4 text-gray-600 font-medium">Total Records: {products.length}</p>

      {/* Products Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{product.id}</td>
                <td className="p-3">{product.title}</td>
                <td className="p-3">${product.price}</td>
                <td className="p-3 flex gap-2">
                  <button
                    onClick={() => setEditProduct(product)}
                    className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => dispatch(deleteProduct(product.id))}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4 text-blue-600">Edit Product</h2>
            <input
              type="text"
              value={editProduct.title}
              onChange={(e) => setEditProduct({ ...editProduct, title: e.target.value })}
              className="border p-2 rounded w-full mb-4 outline-none focus:border-blue-500"
            />
            <input
              type="number"
              value={editProduct.price}
              onChange={(e) => setEditProduct({ ...editProduct, price: e.target.value })}
              className="border p-2 rounded w-full mb-4 outline-none focus:border-blue-500"
            />
            <div className="flex gap-4">
              <button
                onClick={() => {
                  dispatch(updateProduct(editProduct));
                  setEditProduct(null);
                }}
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 w-full"
              >
                Save
              </button>
              <button
                onClick={() => setEditProduct(null)}
                className="bg-gray-400 text-white px-6 py-2 rounded hover:bg-gray-500 w-full"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductsPage;