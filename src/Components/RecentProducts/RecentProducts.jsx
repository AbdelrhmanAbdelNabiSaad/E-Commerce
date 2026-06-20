import axios from "axios";
import style from "./RecentProducts.module.css";
import { useContext, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStackExchange } from "@fortawesome/free-brands-svg-icons";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { CartContext } from "../../Context/CartContext";
import { Link } from "react-router";
import toast from 'react-hot-toast'
export default function RecentProducts() {
  const { addProductToCart } = useContext(CartContext);
  const [recentProducts, setRecentProducts] = useState([]);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  async function addProduct(productId) {
    setIsLoading(true);
    setCurrentProduct(productId)
    let response = await addProductToCart(productId);
    

    if (response.data.status === 'success') {
      toast.success(response.data.message,{
        duration: 2000,
        position: "bottom-left",
      })
    }else {
      toast.error(response.data.message, {
        duration: 2000,
        position: 'bottom-left',
      })
    }
    setIsLoading(false);
  }

  function getProducts() {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/products`)
      .then(({ data }) => {
        setRecentProducts(data.data);
        console.log(data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {recentProducts.map((product) => (
          <div
            key={product.id}
            className="p-4 bg-white rounded-xl hover:shadow-lg border border-transparent hover:border-gray-200"
          >
            <div className="product my-4 group rounded-xl p-2 transition-all duration-300">
              <Link
                to={`productdetails/${product.id}/${product.category.name}`}
              >
                <div className="image-wrapper overflow-hidden rounded-lg ">
                  <img
                    src={product.imageCover}
                    alt={product.title}
                    className="w-full transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="block font-light text-green-600 mt-2 text-sm">
                  {product.category.name}
                </span>
                <h3 className="font-semibold text-gray-800 mb-2 text-sm">
                  {product.title.split(" ").slice(0, 3).join(" ")}
                </h3>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900 text-sm">
                    {product.price} EGP
                  </span>
                  <span>
                    {product.ratingsAverage}{" "}
                    <FontAwesomeIcon
                      icon={faStar}
                      className="text-yellow-400"
                    />
                  </span>
                </div>
              </Link>
              <button
                onClick={() => addProduct(product.id)}
                className="w-full mt-3 py-2 px-5 bg-green-500 text-white font-bold text-sm rounded-xl hover:bg-green-700 transition-colors duration-300 cursor-pointer"
              >
                {currentProduct === product.id && isLoading ? <>Loading...</> : <>Add To Cart</>}
                
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
