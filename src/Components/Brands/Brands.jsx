import axios from "axios";
import style from "./Brands.module.css";
import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function Brands() {

    const [brands, setBrands] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    function getBrands() {
        setLoading(true);
      axios
          .get("https://ecommerce.routemisr.com/api/v1/brands")
          .then(({ data }) => setBrands(data.data))
          .catch((error) => setError(error)).finally(() => setLoading(false));
  }

  useEffect(() => {
    getBrands();
  }, []);
    

    return (
      <>
        <h2 className="text-4xl mb-10 text-gray-900 font-bold text-center p-2">
          The Brands
            </h2>
            {loading && <>
                <div className="h-screen mt-[-200px] flex justify-center items-center">
                    <span className="loader"></span>
            </div>
            </>}
        {error && (
          <div
            className="p-4 mb-4 text-sm text-red-900 rounded-base bg-red-100"
            role="alert"
          >
            {error}
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {brands.map((b) => (
            <>
              <div className="brand bg-white">
                <div className="wrapper">
                  <img src={b.image} alt={b.name} />
                </div>
                <h3 className="text-center text-gray-800 font-bold text-lg">
                  {b.name}
                </h3>
              </div>
            </>
          ))}
        </div>
      </>
    );
}
