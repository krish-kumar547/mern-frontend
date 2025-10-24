import { useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext } from './CartContext';

const Checkout = () => {
  const { userId } = useParams();
  const { cartItems, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  
  const [address, setAddress] = useState({
    name: '',
    street: '',
    city: '',
    postalCode: '',
    country: '',
    phone : ''
  });

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const totalAmount = cartItems.reduce((acc, item) => acc + (item.sellingprice * item.quantity), 0);
    const items = cartItems.map(item => ({
      productId: item._id,
      quantity: item.quantity
    }));

    console.log(JSON.stringify({ userId, items, shippingAddress: address, totalAmount }))
    // Step 1: Create Order
  const orderRes = await fetch(`${process.env.REACT_APP_API_URL}/api/placeorder`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, items, shippingAddress: address, totalAmount })
  });

  const orderData = await orderRes.json();
  if (orderRes.ok) {
    // Step 2: Open Razorpay Payment Window
    const options = {
      key: 'rzp_test_99IwqPHWTFKkXS', // 🔥 Replace with your real Razorpay key
      amount: totalAmount * 100, // Amount in paise
      currency: "INR",
      name: "Verse Couture",
      description: "Order Payment Verse Couture",
      handler: async function (response) {
        // Payment successful

        // Step 3: Update backend with payment success
        const sellingpriceRes = await fetch(`${process.env.REACT_APP_API_URL}/api/updatepayment/${orderData._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            paymentId: response.razorpay_payment_id,
            paymentStatus: 'Paid'
          })
        });

        if (sellingpriceRes.ok) {
          alert('Payment Successful!');
          clearCart();
          navigate('/'); // or Thank You page
        } else {
          alert('Payment captured but failed to update order.');
        }
      },
      prefill: {
        name: address.name,
        email: 'user@example.com', // optional
        contact: address.phone // optional
      },
      theme: {
        color: "#3399cc"
      }
    };
    
    const rzp = new window.Razorpay(options);
    rzp.open();
  } else {
    alert('Failed to create order. Try again.');
  }
};


  return (
    <div className="container mt-5">
      <h2 className="mb-4">Checkout</h2>
      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-6">
          <label htmlFor="name" className="form-label">Full Name</label>
          <input type="text" className="form-control" id="name" name="name" onChange={handleChange} required />
        </div>

       <div className="col-md-6">
          <label htmlFor="name" className="form-label">phone no</label>
          <input type="text" className="form-control" id="name" name="phone" onChange={handleChange} required />
        </div>

        
        <div className="col-12">
          <label htmlFor="street" className="form-label">Street Address</label>
          <input type="text" className="form-control" id="street" name="street" onChange={handleChange} required />
        </div>
        
        <div className="col-md-6">
          <label htmlFor="city" className="form-label">City</label>
          <input type="text" className="form-control" id="city" name="city" onChange={handleChange} required />
        </div>
        
        <div className="col-md-4">
          <label htmlFor="postalCode" className="form-label">Postal Code</label>
          <input type="text" className="form-control" id="postalCode" name="postalCode" onChange={handleChange} required />
        </div>
        
        <div className="col-md-2">
          <label htmlFor="country" className="form-label">Country</label>
          <input type="text" className="form-control" id="country" name="country" onChange={handleChange} required />
        </div>

        <div className="col-12">
          <button type="submit" className="btn btn-primary w-100">Submit Order</button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;