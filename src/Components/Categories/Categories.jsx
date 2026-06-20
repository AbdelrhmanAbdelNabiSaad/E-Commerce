import { Link, useParams } from 'react-router'
import style from './Categories.module.css'
import axios from 'axios';
import { useContext, useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { CartContext } from '../../Context/CartContext';

export default function Categories() {
    const { category } = useParams();
    const { addProductToCart } = useContext(CartContext);
    const [products, setProducts] = useState([]);
    async function getProduct(c) {
        let {data} = await axios.get(`https://ecommerce.routemisr.com/api/v1/products`);
        let productsCategory = data.data.filter(p => p.category.name === category);
        setProducts(productsCategory);
    }

    async function addProduct(productId) {
        let response = await addProductToCart(productId);
    }

    useEffect(() => {
        getProduct(category)
    }, [category])

    return <>
        
        <h1 className='p-5 text-3xl font-bold'>All Product Categories By <span className='text-green-500'>{category}</span></h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {products.map((product) => (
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
                    Add To Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        
    </>
}
