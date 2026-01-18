import { useState, useEffect } from "react";
import { NavLink } from "react-router";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      console.log(data.products);
      
      setProducts(data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold mb-8 text-gray-800 text-center">Featured Products</h1>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {products.map((p) => (
          <li
            key={p.id}
            className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow flex items-center gap-4"
          >
            <div className="w-20 h-20 bg-gray-200 rounded-lg shrink-0 overflow-hidden">
              <img
                src={p.thumbnail}
                alt={p.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grow">
              <h3 className="font-semibold text-gray-700 text-lg leading-tight">
                {p.title}
              </h3>
              <p className="text-blue-600 font-bold mt-1">
                ${p.price}
              </p>
            </div>
            <NavLink
              to={`/products/${p.id}`}
              className="bg-gray-800 text-white p-2 rounded-md"
            >
              View
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
