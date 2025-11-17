


import React, { useState, useEffect } from "react";

// Fallback products
const fallbackProducts = [
  {
    id: 1,
    title: "Sample Product 1",
    description: "This is a sample product description.",
    price: 49.99,
    images: ["https://picsum.photos/400/300?1"],
  },
  {
    id: 2,
    title: "Sample Product 2",
    description: "Another sample product for testing.",
    price: 29.99,
    images: ["https://picsum.photos/400/300?2"],
  },
  {
    id: 3,
    title: "Sample Product 3",
    description: "Third sample product for demonstration.",
    price: 19.99,
    images: ["https://picsum.photos/400/300?3"],
  },
];

const HomeProducts = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("https://api.escuelajs.co/api/v1/products");
        if (!res.ok) throw new Error("Server Error");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("API fetch failed, using fallback data:", error);
        setProducts(fallbackProducts);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="container mx-auto px-4">
      <h1 className="text-3xl font-bold text-center my-5">Our Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="card bg-base-100 shadow-sm">
            <figure>
              <img
                src={
                  product.images?.[0] &&
                  !product.images[0].includes("placeimg.com")
                    ? product.images[0]
                    : "https://picsum.photos/400/300"
                }
                alt={product.title || "Product"}
                className="w-full h-56 object-cover"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{product.title}</h2>
              <p className="text-sm text-gray-700">
                {product.description?.slice(0, 100) ||
                  "No description available"}
              </p>
              <p className="font-bold text-lg mt-2">${product.price}</p>
              <div className="card-actions justify-end mt-3">
                <button className="btn btn-primary">Buy Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeProducts;
