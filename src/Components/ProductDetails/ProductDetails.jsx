import { useParams } from "react-router";
import { Link } from "react-router";
import style from "./ProductDetails.module.css";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { CartContext } from "../../Context/CartContext";
import toast from "react-hot-toast";
export default function ProductDetails() {
  const { id, category } = useParams();
  const { addProductToCart } = useContext(CartContext);

  const [productDetails, setProductDetails] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentProduct, setCurrentProduct] = useState(null);

  async function addProduct(productId) {
    setLoading(true);
    setCurrentProduct(productId)
    let response = await addProductToCart(productId);
     if (response.data.status === "success") {
       toast.success(response.data.message, {
         duration: 2000,
         position: "bottom-left",
       });
     } else {
       toast.error(response.data.message, {
         duration: 2000,
         position: "bottom-left",
       });
     }
    setLoading(false);
  }

  function getProductDetails(productId) {
    setLoading(true);
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/products/${productId}`)
      .then(({ data }) => {
        setProductDetails(data.data);
      })
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }

  function getRelatedProducts(category) {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/products`)
      .then(({ data }) => {
        let related = data.data.filter((p) => p.category.name === category);
        setRelatedProducts(related);
      })
      .catch((error) => setError(error));
  }

  useEffect(() => {
    getProductDetails(id);
    getRelatedProducts(category);
  }, [id, category]);

  return (
    <>
      <div className="container mx-auto p-3">
        {error && (
          <div
            className="p-4 mb-4 text-sm text-red-900 rounded-base bg-red-100"
            role="alert"
          >
            {error}
          </div>
        )}
        {!productDetails ? (
          <>
            {loading && (
              <div className="h-screen mt-[-100px] flex justify-center items-center">
                <span className="loader"></span>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="flex flex-col md:flex-row items-center mb-10 gap-10">
              <div className="image-wrapper">
                <img
                  src={productDetails?.imageCover}
                  className="w-full h-full md:h-100 rounded-lg"
                  alt={productDetails?.title}
                />
              </div>
              <div className="info flex flex-col  p-6">
                <h1 className="text-3xl font-semibold text-gray-900">
                  {productDetails?.title}
                </h1>
                <p className="text-lg text-gray-500 mt-4 leading-relaxed">
                  {productDetails?.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">
                    {productDetails?.price} EGP
                  </span>
                  <span className="text-gray-900 text-sm">
                    {productDetails?.ratingsAverage}{" "}
                    <FontAwesomeIcon
                      icon={faStar}
                      className="text-yellow-500"
                    />
                  </span>
                </div>
                <button
                  onClick={() => addProduct(id)}
                  className="w-full py-4 px-5 bg-green-500 mt-10 text-white font-bold rounded-lg text-lg hover:bg-green-700 transition-all duration-300 hover:cursor-pointer"
                >
                  {loading ? <>Loading...</> : <>Add To Cart</>}
                </button>
              </div>
            </div>
            <div className="mt-20">
              {relatedProducts.length > 0 && (
                <>
                  <h2 className="text-3xl text-gray-900 font-bold">
                    Product Related
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                    {relatedProducts.map((product) => (
                      <div
                        key={product.id}
                        className="p-4 bg-white rounded-xl hover:shadow-lg border border-transparent hover:border-gray-200"
                      >
                        <div className="product my-4 group rounded-xl p-2 transition-all duration-300">
                          <Link
                            to={`/productdetails/${product.id}/${product.category.name}`}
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
                                {product.ratingsAverage}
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
                            {currentProduct === product.id && loading ? <>Loading...</> : <>Add To Cart</>}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
}
