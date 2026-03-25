import React, { useEffect, useState, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { CartContext } from "./CartContext";

const Productdetails = () => {
  const { addToCart } = useContext(CartContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const [spdata, setspData] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await res.json();
      setspData(data);
    };
    loadData();
  }, [id]);

  const rating = Math.round(spdata?.rating?.rate || 0);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 flex gap-10 w-[1000px]">

        {/* Image */}
        <div className="flex-1 flex justify-center items-center">
          <img
            src={spdata?.image}
            className="h-[350px] object-contain hover:scale-105 transition"
          />
        </div>

        {/* Details */}
        <div className="flex-1 flex flex-col gap-4">
          <h1 className="text-2xl font-bold">{spdata?.title}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={
                  i < rating ? "text-yellow-400" : "text-gray-300"
                }
              />
            ))}
            <span className="text-gray-600">
              ({spdata?.rating?.count} reviews)
            </span>
          </div>

          {/* Price */}
          <p className="text-3xl font-semibold text-green-600">
            ${spdata?.price}
          </p>

          {/* Description */}
          <p className="text-gray-600">{spdata?.description}</p>

          {/* Buttons */}
          <div className="flex gap-4 mt-4">
            <button
              onClick={() => {
                addToCart(spdata);
                navigate("/cart");
              }}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Add to Cart
            </button>

            <Link to="/home">
              <button className="border border-gray-400 px-6 py-2 rounded-lg hover:bg-gray-200 transition">
                Back
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Productdetails;