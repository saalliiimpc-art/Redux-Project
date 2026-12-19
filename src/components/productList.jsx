import { useQuery } from "@tanstack/react-query"

import { useDispatch } from "react-redux"
import { AddToCart } from "../Redux/Slices/cartSlice"

import { useNavigate } from "react-router-dom"

function ProductList() {

    const Dispatch = useDispatch()
    const Navigate = useNavigate()

    const { data, isLoading, isError } = useQuery({
        queryKey: ["products"],
        queryFn: async () => {
            const res = await fetch("https://dummyjson.com/products")
            return res.json()
        }
    })

    if (isLoading) {
        return <h1>loading.....</h1>
    } if (isError) {
        return <h1>Somthing Went Wrong..!</h1>
    }






    return (
        <div className="min-h-screen bg-white p-6 italic">

            <div className="flex justify-between items-center mb-8 border-b-2 border-black pb-4">

                <h1 className="text-3xl font-bold text-black capitalize">
                    products
                </h1>

                <button
                    onClick={() => Navigate("/CartPage")}
                    className="bg-white text-black border-2 border-black rounded-lg px-5 py-2 font-bold capitalize hover:bg-black hover:text-white transition"
                >
                    carts 🛒
                </button>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                {data.products.map((item) => (

                    <div
                        key={item.id}
                        className="bg-white border-2 border-black rounded-none p-4 hover:shadow-lg transition"
                    >

                        <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="w-full h-48 object-contain border-b border-black mb-4"
                        />

                        <h3 className="text-lg font-bold text-black mb-2 capitalize">
                            {item.title}
                        </h3>

                        <h4 className="text-xl font-bold text-black mb-4">
                            ${item.price}
                        </h4>

                        <button
                            onClick={() => {
                                Dispatch(AddToCart(item))
                                alert("added")
                            }}
                            className="w-full bg-black text-white border-2 border-black rounded-lg py-2 font-bold capitalize hover:bg-white hover:text-black transition"
                        >
                            Add To Cart 🛒
                        </button>

                    </div>

                ))}

            </div>

        </div>
    )

}
export default ProductList