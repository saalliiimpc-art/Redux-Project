import { useSelector, useDispatch } from "react-redux";

import { useNavigate } from "react-router-dom";

import { RemoveFromCart, increaseQuantity, decreseQuantity } from "../Redux/Slices/cartSlice";

function CartPage() {

    const Cart = useSelector((state) => state.Cart)

    const Navigate = useNavigate()
    const Dispacth = useDispatch()



    const totalItem = Cart.reduce((total, item) => {
        return total + item.quantity
    }, 0)

    const grantTotal = Cart.reduce((total, item) => {
        return total + (item.price * item.quantity)
    },0)


    return (
        <div className="min-h-screen bg-white p-6 italic">

            {/* Header */}

            <div className="flex justify-between items-center mb-8 border-b-2 border-black pb-4">

                <h1 className="text-3xl font-bold text-black capitalize">
                    carts
                </h1>

                <button
                    onClick={() => Navigate("/")}
                    className="bg-white text-black border-2 border-black rounded-lg px-5 py-2 font-bold capitalize hover:bg-black hover:text-white transition"
                >
                    Home
                </button>

            </div>
            <div className="border-2 border-black rounded-lg p-5 mb-8">

                <h2 className="text-xl font-bold">
                    Cart Items: {totalItem}
                </h2>

                <h2 className="text-xl font-bold mt-3">
                    Grand Total: ${grantTotal.toFixed(2)}
                </h2>

            </div>

            {/* Cart Items */}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {Cart.map((item) => (

                    <div
                        key={item.id}
                        className="border-2 border-black bg-white p-5 hover:shadow-lg transition"
                    >

                        <div>

                            <img
                                src={item.thumbnail}
                                alt={item.title}
                                className="w-full h-48 object-contain border-b border-black mb-4"
                            />

                            <h2 className="text-xl font-bold text-black mb-2 capitalize">
                                {item.title}
                            </h2>

                            <h3 className="text-lg font-bold text-black mb-4">
                                ${item.price}
                            </h3>

                        </div>

                        {/* Quantity */}

                        <div className="flex items-center justify-center gap-5 mb-4">

                            <button
                                onClick={() => Dispacth(decreseQuantity(item.id))}
                                disabled={item.quantity === 1}
                                className="border-2 border-black rounded-lg px-4 py-1 font-bold bg-white text-black hover:bg-black hover:text-white disabled:opacity-40"
                            >
                                -
                            </button>

                            <span className="text-xl font-bold">
                                {item.quantity}
                            </span>

                            <button
                                onClick={() => Dispacth(increaseQuantity(item.id))}
                                className="border-2 border-black rounded-lg px-4 py-1 font-bold bg-white text-black hover:bg-black hover:text-white"
                            >
                                +
                            </button>

                        </div>

                        {/* Total Price */}

                        <h3 className="text-center font-bold text-lg mb-4">
                            Total: ${(item.price * item.quantity).toFixed(2)}
                        </h3>

                        {/* Remove Button */}

                        <button
                            onClick={() => Dispacth(RemoveFromCart(item.id))}
                            className="w-full bg-black text-white border-2 border-black rounded-lg py-2 font-bold capitalize hover:bg-white hover:text-black transition"
                        >
                            Remove Item
                        </button>

                    </div>

                ))}

            </div>


            {Cart.length === 0 && (
                <h2 className="text-center text-2xl font-bold mt-10">
                    Your Cart Is Empty!
                </h2>
            )}



        </div>


    )
}
export default CartPage;