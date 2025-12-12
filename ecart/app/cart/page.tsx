"use client";

import AddressDropDown from "@/components/AddressDropDown";
import {
  decreaseCount,
  deleteProduct,
  getCartItems,
  increaseCount,
} from "@/lib/api";
import { ProductProps } from "@/types/ProductProps";
import { useEffect, useState } from "react";
export default function page() {
  const [product, setProduct] = useState<ProductProps[]>([]);

  useEffect(() => {
    const fetchCart = async () => {
      const data = await getCartItems();

      const normalized = data.map((item: any) => ({
        ...item,
        id: item.id ?? item.product_id ?? item.cart_item_id,
      }));

      setProduct(normalized);
    };
    fetchCart();
  }, []);

  const handleIncrease = async (id: number) => {
    try {
      await increaseCount(id);

      setProduct((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  const handleDecrease = async (id: number) => {
    try {
      await decreaseCount(id);

      setProduct((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteProduct(id);
    } catch (err) {
      console.log(err);
    }

    setProduct((prev) => prev.filter((item) => item.id !== id));
    
  };

  return (
    <div className="flex flex-row gap-5 justify-around  mt-[90px] px-[100px]">
      <div className="w-full ">
        <div className="m-3">
          <div className="flex justify-between">
            <h1 className="text-2xl">Your Cart</h1>
            <h3 className="text-2xl font-bold text-gray-400">
              {" "}
              {product.length} Items
            </h3>
          </div>
          <hr className="border border-gray-300 mt-6" />

          <div className="mt-2">
            <table className="min-w-full border-collapse ">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-4">Product Details</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Quantity</th>
                  <th className="p-4">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(product) &&
                  product.map((item) => (
                    <tr key={item.id} className="">
                      <td className=" p-4 flex items-center">
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className="w-16 h-16 object-cover mr-4"
                        />
                        <span>{item.title}</span>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-orange-500 ml-4 hover:underline"
                        >
                          Remove
                        </button>
                      </td>
                      <td className="">${Number(item.price).toFixed(2)}</td>
                      <td className=" p-4 flex items-center justify-center">
                        <button
                          onClick={() => handleDecrease(item.id)}
                          className="p-1 bg-gray-200 border border-gray-400 rounded-lg disabled:opacity-50"
                          disabled={item.quantity === 1}
                        >
                          -
                        </button>
                        <span className="mx-4">{item.quantity}</span>
                        <button
                          onClick={() => handleIncrease(item.id)}
                          className="p-1 bg-gray-200 border border-gray-400 rounded-lg"
                        >
                          +
                        </button>
                      </td>
                      <td className=" p-4">
                        $
                        {(Number(item.price) * Number(item.quantity)).toFixed(
                          2
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="bg-gray-100 w-[550px] h-[580px]">
        <h2 className="text-2xl p-3">Order Summary</h2>
        <hr className="mx-3 border-gray-300" />

        <div className="flex flex-col gap-3 px-2 mx-3 py-2">
          <h3 className="font-medium">SELECT ADDRESS</h3>
          {/* Drop Down address button should Add Here */}
          <AddressDropDown />
        </div>

        <div className="flex flex-col gap-2 px-2 mx-3">
          <h3 className="font-medium">PROMO CODE</h3>
          <input
            type="text"
            placeholder="Enter Promo Code"
            className="border border-gray-200  bg-white py-2 px-2 flex justify-between items-center"
          />
          <button className="bg-orange-400 rounded-md w-[100px] h-[40px] text-white hover:bg-orange-600 hover:text-black">
            Apply
          </button>
        </div>
        <hr className="mx-3 border-gray-300 my-4" />
        <div className="flex justify-between p-2 ">
          <span>ITEMS</span>
          <span>Cost</span>
        </div>

        <div className="flex justify-between p-2 ">
          <span>Shipping Fee</span>
          <span>Free</span>
        </div>

        <div className="flex justify-between p-2 ">
          <span>Tax (2%)</span>
          <span>$27</span>
        </div>

        <hr className="mx-3 border-gray-300 my-4" />

        <div className="flex justify-between p-2 ">
          <span className="text-xl font-medium">Total</span>
          <span className="text-xl font-medium">$amt</span>
        </div>

        <div className="flex justify-between items-center px-4 mt-4">
          <button className="w-full bg-orange-400 rounded-md py-3 text-white hover:bg-orange-600">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
