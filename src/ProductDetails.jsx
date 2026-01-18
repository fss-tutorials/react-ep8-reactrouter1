import { useEffect, useState } from "react";



const ProductDetails = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`https://dummyjson.com/products/`);
      const data = await res.json();
      setProduct(data);
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading product...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-4">
          <div className="aspect-4/5 bg-gray-100 rounded-3xl border-2 border-gray-200 overflow-hidden">
            <img src="" alt="" className="w-full h-full object-cover"/>
          </div>
        </div>
    
        <div className="flex flex-col">

          <div className="mb-6">
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-2"></h1>
            <p className="text-2xl font-light text-gray-500">price</p>
          </div>

          <div className="border-t border-b border-gray-100 py-6 mb-8">
            <h3 className="text-sm font-bold text-gray-900 uppercase mb-3">Description</h3>
            <p className="text-gray-600 leading-relaxed italic">product description</p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
