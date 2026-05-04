import React, { useState } from 'react'
import { useSelector } from 'react-redux';
import { useForm } from "react-hook-form"
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Swal from 'sweetalert2';
import { useCreateOrderMutation } from '../../redux/features/orders/ordersApi';

const CheckoutPage = () => {
    const cartItems = useSelector(state => state.cart.cartItems);
    const totalPrice = cartItems.reduce((acc, item) => acc + (item.newPrice * item.quantity), 0).toFixed(2);
    const { currentUser } = useAuth()
    const { register, handleSubmit, formState: { errors } } = useForm()
    const [createOrder, { isLoading }] = useCreateOrderMutation();
    const navigate = useNavigate()
    const [isChecked, setIsChecked] = useState(false)

    const onSubmit = async (data) => {
        if (cartItems.length === 0) {
            Swal.fire({ icon: 'warning', title: 'Cart empty', text: 'Please add a book before checkout.' })
            return;
        }

        const newOrder = {
            name: data.name,
            email: currentUser?.email,
            address: {
                street: data.address,
                city: data.city,
                country: data.country,
                state: data.state,
                zipcode: data.zipcode
            },
            phone: data.phone,
            productIds: cartItems.map(item => item?._id),
            items: cartItems.map((item) => ({
                productId: item._id,
                title: item.title,
                quantity: item.quantity,
                price: item.newPrice
            })),
            totalPrice,
        }
        
        try {
            await createOrder(newOrder).unwrap();
            Swal.fire({
                title: "Order Confirmed",
                text: "Your order has been placed successfully.",
                icon: "success",
                confirmButtonColor: "#1A73E8",
            });
            navigate("/orders")
        } catch (error) {
            console.error("Error placing order", error);
            Swal.fire({ icon: "error", title: "Order failed", text: "Please try again." })
        }
    }

    return (
        <section className="py-8">
            <div className="mb-8">
                <p className="section-kicker">Cash on delivery</p>
                <h1 className="section-title mt-2">Checkout</h1>
                <p className="section-copy mt-2">Login is required before users can buy books.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
                <form onSubmit={handleSubmit(onSubmit)} className="premium-panel p-5 md:p-8">
                    <div className="mb-6">
                        <h2 className="text-2xl font-black text-ink dark:text-white">Delivery Details</h2>
                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Please fill all fields for smooth delivery.</p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Full Name</label>
                            <input {...register("name", { required: true })} className="input-premium" />
                            {errors.name && <p className="mt-1 text-xs font-bold text-Favorite">Name is required</p>}
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Email</label>
                            <input disabled value={currentUser?.email || ""} className="input-premium opacity-75" />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Phone Number</label>
                            <input {...register("phone", { required: true })} type="tel" className="input-premium" placeholder="+91 98765 43210" />
                            {errors.phone && <p className="mt-1 text-xs font-bold text-Favorite">Phone is required</p>}
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Country</label>
                            <input {...register("country", { required: true })} defaultValue="India" className="input-premium" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Address / Street</label>
                            <input {...register("address", { required: true })} className="input-premium" />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">City</label>
                            <input {...register("city", { required: true })} className="input-premium" />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">State</label>
                            <input {...register("state", { required: true })} className="input-premium" />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Zipcode</label>
                            <input {...register("zipcode", { required: true })} className="input-premium" />
                        </div>
                    </div>

                    <label className="mt-6 flex items-start gap-3 rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm font-semibold text-slate-600 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-300">
                        <input
                            onChange={(event) => setIsChecked(event.target.checked)}
                            type="checkbox"
                            className="mt-1"
                        />
                        <span>
                            I agree to the <Link to="/terms" className="font-black text-primary underline">Terms & Conditions</Link> and <Link to="/privacy" className="font-black text-primary underline">Shopping Policy</Link>.
                        </span>
                    </label>

                    <button disabled={!isChecked || isLoading || cartItems.length === 0} className="btn-primary mt-6 w-full">
                        {isLoading ? 'Placing Order...' : 'Place Order'}
                    </button>
                </form>

                <aside className="premium-panel h-fit p-6">
                    <h2 className="text-xl font-black text-ink dark:text-white">Summary</h2>
                    <div className="mt-5 space-y-4">
                        {cartItems.map((item) => (
                            <div key={item._id} className="flex justify-between gap-3 text-sm">
                                <div>
                                    <p className="font-bold text-ink line-clamp-1 dark:text-white">{item.title}</p>
                                    <p className="text-slate-500 dark:text-slate-400">Qty {item.quantity}</p>
                                </div>
                                <p className="font-black text-ink dark:text-white">₹{item.newPrice * item.quantity}</p>
                            </div>
                        ))}
                    </div>
                    <div className="my-5 border-t border-slate-200 dark:border-white/10"></div>
                    <div className="flex justify-between text-lg font-black text-ink dark:text-white">
                        <span>Total</span>
                        <span>₹{totalPrice}</span>
                    </div>
                </aside>
            </div>
        </section>
    )
}

export default CheckoutPage
