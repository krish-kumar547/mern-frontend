import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const { userId } = useParams();

  useEffect(() => {
    const fetchOrders = async () => {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/myorders/${userId}`);
      const data = await res.json();
      setOrders(data);
    };
    fetchOrders();
  }, [userId]);

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>🛒 My Orders</h2>
      {orders.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No orders found.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {orders.map(order => (
            <div key={order._id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '10px', background: '#fafafa', boxShadow: '0px 2px 5px rgba(0,0,0,0.1)' }}>
              <h4>Order ID: {order._id.substring(0, 8)}...</h4>
              <p><strong>Total Amount:</strong> ₹{order.totalAmount}</p>
              <p><strong>Status:</strong> {order.paymentStatus}</p>
              <p><strong>Ordered At:</strong> {new Date(order.createdAt).toLocaleString()}</p>
              <Link to={`/orderdetails/${order._id}`} style={{ textDecoration: 'none', color: 'white' }}>
                <button style={{ marginTop: '10px', backgroundColor: '#007bff', color: 'white', padding: '8px 12px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                  View Details
                </button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
