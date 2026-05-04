import React from 'react';
import axios from 'axios';
import { useState, useEffect } from 'react';
import getBaseUrl from '../../../utils/baseURL';

const AdminUsers = () => {
  const [allCustomers, setAllCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const usersRes = await axios.get(`${getBaseUrl()}/api/admin/users`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        const registeredUsers = Array.isArray(usersRes.data) ? usersRes.data : [];
        
        try {
          const customersRes = await axios.get(`${getBaseUrl()}/api/admin/order-customers`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          });
          const orderCustomers = Array.isArray(customersRes.data) ? customersRes.data : [];
          
          const usersWithType = registeredUsers.map(user => ({
            ...user,
            customerType: 'registered',
            displayName: user.username,
            phone: user.phone || 'N/A',
            address: user.address || 'N/A',
            totalOrders: 0,
            totalSpent: 0
          }));
          
          const customersWithType = orderCustomers.map(customer => ({
            ...customer,
            customerType: 'order',
            displayName: customer.name,
            username: customer.email
          }));
          
          const combined = [...customersWithType];
          usersWithType.forEach(user => {
            if (!combined.some(c => c.email === user.email || c.username === user.username)) {
              combined.push(user);
            }
          });
          
          setAllCustomers(combined);
        } catch (error) {
          console.error('Failed to fetch order customers:', error);
          setAllCustomers(registeredUsers.map(user => ({
            ...user,
            customerType: 'registered',
            displayName: user.username,
            phone: 'N/A',
            address: 'N/A',
            totalOrders: 0,
            totalSpent: 0
          })));
        }
      } catch (error) {
        console.error('Failed to fetch users:', error);
        setAllCustomers([]);
      }

      try {
        const ordersRes = await axios.get(`${getBaseUrl()}/api/admin/all-orders`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        setOrders(Array.isArray(ordersRes.data) ? ordersRes.data : []);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Customers Management</h1>
        
        {/* Customers Table */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden mb-8">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Address</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Orders</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Total Spent</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {allCustomers.map((customer, index) => (
                    <tr key={customer._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{index + 1}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{customer.displayName}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{customer.email || customer.username || 'N/A'}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{customer.phone}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {customer.address?.city || 'N/A'}
                        {customer.address?.state && `, ${customer.address.state}`}
                        {customer.address?.zipcode && ` ${customer.address.zipcode}`}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          customer.customerType === 'order' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                        }`}>
                          {customer.customerType === 'order' ? 'Buyer' : 'User'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{customer.totalOrders}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {customer.totalSpent > 0 ? `₹${customer.totalSpent}` : '₹0'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {allCustomers.length === 0 && (
              <div className="p-8 text-center text-gray-500">
                No customers found.
              </div>
            )}
        </div>

        {/* Orders Table */}
        <h2 className="text-2xl font-bold text-gray-900 mb-4">All Orders</h2>
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Customer Name</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Books</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order._id?.slice(-8)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.phone}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {order.productIds?.map((book, i) => (
                          <span key={i} className="block">{book.title || book}</span>
                        )) || order.productIds?.length || 0} book(s)
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">₹{order.totalPrice}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {orders.length === 0 && (
              <div className="p-8 text-center text-gray-500">
                No orders found.
              </div>
            )}
        </div>
      </div>
    </section>
  );
};

export default AdminUsers;
