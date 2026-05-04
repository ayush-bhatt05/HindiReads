import React from 'react'
import { useGetOrderByEmailQuery } from '../../redux/features/orders/ordersApi'
import { useAuth } from '../../context/AuthContext';

const OrderPage = () => {
    const { currentUser } = useAuth()
    const { data: orders = [], isLoading, isError } = useGetOrderByEmailQuery(currentUser.email);

    if (isLoading) return <div className="premium-panel p-8 text-center font-bold text-ink dark:text-white">Loading orders...</div>
    if (isError) return <div className="premium-panel p-8 text-center font-bold text-Favorite">Error getting orders data</div>

    return (
        <section className='py-8'>
            <div className="mb-8">
                <p className="section-kicker">Account</p>
                <h1 className='section-title mt-2'>Your Orders</h1>
            </div>
            {orders.length === 0 ? (
                <div className="premium-panel p-8 text-center font-bold text-ink dark:text-white">No orders found.</div>
            ) : (
                <div className="space-y-5">
                    {orders.map((order, index) => {
                        const items = order.items?.length
                            ? order.items
                            : order.productIds.map((productId) => ({ productId, title: productId, quantity: 1 }));

                        return (
                            <article key={order._id} className="premium-panel hover-lift p-5">
                                <p className='chip mb-3'>Order #{index + 1}</p>
                                <h2 className="font-black text-ink dark:text-white">Order ID: {order._id}</h2>
                                <div className="mt-3 grid gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 md:grid-cols-2">
                                    <p>Name: {order.name}</p>
                                    <p>Email: {order.email}</p>
                                    <p>Phone: {order.phone}</p>
                                    <p className="font-black text-primary">Total Price: ₹{order.totalPrice}</p>
                                </div>
                                <h3 className="mt-4 font-black text-ink dark:text-white">Address</h3>
                                <p className="text-slate-600 dark:text-slate-300">
                                    {order.address?.street ? `${order.address.street}, ` : ''}{order.address?.city}, {order.address?.state}, {order.address?.country}, {order.address?.zipcode}
                                </p>
                                <h3 className="mt-4 font-black text-ink dark:text-white">Items</h3>
                                <ul className="mt-2 space-y-1 text-sm text-slate-600 dark:text-slate-300">
                                    {items.map((item) => (
                                        <li key={item.productId || item.title}>{item.title} x {item.quantity}</li>
                                    ))}
                                </ul>
                            </article>
                        )
                    })}
                </div>
            )}
        </section>
    )
}

export default OrderPage
