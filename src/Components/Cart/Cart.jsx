import { useContext, useEffect, useEffectEvent, useState } from "react";
import style from "./Cart.module.css";
import { CartContext } from "../../Context/CartContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";

export default function Cart() {
  const { getLoggedUserCart, updateCartItemCount, deleteCartItem } =
    useContext(CartContext);

  const [cartDetails, setCartDetails] = useState(null);

  async function getCartItem() {
    const response = await getLoggedUserCart();
    setCartDetails(response.data.data);
    console.log(response.data.data)
  }

  async function updateCartCount(productId, count) {
    let response = await updateCartItemCount(productId, count);
    setCartDetails(response.data.data);
  }

  async function deleteItem(productId) {
    let response = await deleteCartItem(productId);
    setCartDetails(response.data.data);
  }

  useEffect(() => {
    getCartItem();
  }, []);

  return (
    <div className="">
      <h2 className="text-center text-green-500 font-bold text-3xl mb-6">
        Shopping Cart
      </h2>
      {cartDetails?.products?.length === 0 ? (
        <>
          <div className="text-center text-gray-400 text-xl py-20">
            Your Cart Is Empty
          </div>
        </>
      ) : (
        <>
          <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-gray-300">
            <table className="w-full text-sm text-left rtl:text-right text-body">
              <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-gray-100">
                <tr>
                  <th
                    scope="col"
                    className="px-16 py-3 font-semibold text-gray-600"
                  >
                    Image
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 font-semibold text-gray-600"
                  >
                    Product
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 font-semibold text-gray-600"
                  >
                    Qty
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 font-semibold text-gray-600"
                  >
                    Price
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 font-semibold text-gray-600"
                  >
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {cartDetails?.products?.map((product) => (
                  <tr className="bg-white border-b border-b-gray-200 hover:bg-gray-50 duration-200 transition-colors">
                    <td className="p-4">
                      <img
                        src={product.product.imageCover}
                        className="w-16 md:w-24 max-w-full max-h-full rounded-md"
                        alt={product.product.title}
                      />
                    </td>
                    <td className="px-6 py-4 font-semibold text-heading">
                      {product.product.title}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            updateCartCount(
                              product.product.id,
                              product.count - 1,
                            )
                          }
                          className="w-7 h-7 flex items-center justify-center bg-gray-100 border-gray-300 rounded-full hover:bg-gray-200 transition-colors duration-200"
                        >
                          <FontAwesomeIcon
                            icon={faMinus}
                            className="text-xs text-gray-600"
                          />
                        </button>
                        <span className="font-semibold w-6 text-center">
                          {product.count}
                        </span>
                        <button
                          onClick={() =>
                            updateCartCount(
                              product.product.id,
                              product.count +1,
                            )
                          }
                          className="w-7 h-7 flex items-center justify-center bg-gray-100 border-gray-300 rounded-full hover:bg-gray-200 transition-colors duration-200"
                        >
                          <FontAwesomeIcon
                            icon={faPlus}
                            className="text-xs text-gray-600"
                          />
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-gray-800">
                      {product.price * product.count} EGP
                    </td>
                    <td className="px-6 py-4">
                      <button onClick={()=> deleteItem(product.product.id)} className="flex items-center gap-1 text-red-500 hover:text-red-700 font-semibold transition-colors duration-200">
                        <FontAwesomeIcon icon={faTrash} />
                        <span>Remove</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-end">
            <div className="bg-gray-50 border border-gray-200 rounded-xl px-8 py-5 text-center">
              <p className="text-xl font-bold text-gray-900">
                Total Price:{" "}
                <span className="text-green-600">
                  {cartDetails?.totalCartPrice}
                </span>
              </p>
              <button onClick={()=> setCartDetails([])} className="text-white mt-5 w-full bg-green-600 hover:bg-green-700 font-bold py-2.5 px-6 rounded-xl transition-colors duration-300">
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
