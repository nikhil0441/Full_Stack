import { useEffect, useState } from "react";
import API from "./api";
import "../css/Cart.css";
import "bootstrap/dist/css/bootstrap.min.css";

// AOS & Toastify
import AOS from "aos";
import "aos/dist/aos.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Cart({ setCartCount }) {
  const [cartItems, setCartItems] = useState([]);
  const [msg, setMsg] = useState("");
  const [total, setTotal] = useState(0);
  const [gst, setGst] = useState(0);
  const [deliveryCharge, setDeliveryCharge] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);

  const username = localStorage.getItem("username");

  useEffect(() => {
    AOS.init({ duration: 600 });

    if (!username) {
      setMsg("You must be logged in to see your cart");
      setCartItems([]);
      resetTotals();
      setCartCount(0);
      return;
    }
    fetchCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username]);

  const resetTotals = () => {
    setTotal(0);
    setGst(0);
    setDeliveryCharge(0);
    setDiscount(0);
    setGrandTotal(0);
  };

  const fetchCart = async () => {
    try {
      const res = await API.get("/api/cart", { params: { username } });
      const items = res.data || [];
      setCartItems(items);

      calculateTotal(items);

      const count = items.reduce((acc, it) => acc + (it.quantity || 0), 0);
      setCartCount(count);
    } catch (err) {
      console.error("❌ Fetch cart error:", err);
      toast.error("Error fetching cart");
    }
  };

  const calculateTotal = (items) => {
    const base = items.reduce((acc, item) => {
      const price = item?.product?.price || 0;
      const qty = item.quantity || 0;
      return acc + price * qty;
    }, 0);

    const gstAmount = parseFloat((base * 0.12).toFixed(2));
    const delivery = base < 10000 && base > 0 ? 50 : 0;
    let disc = 0;

    if (appliedPromo === "SAVE10") {
      disc = parseFloat((base * 0.1).toFixed(2));
    }

    const final = parseFloat((base + gstAmount + delivery - disc).toFixed(2));

    setTotal(base);
    setGst(gstAmount);
    setDeliveryCharge(delivery);
    setDiscount(disc);
    setGrandTotal(final);
  };

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === "SAVE10") {
      setAppliedPromo("SAVE10");
      toast.success("Promo code applied: 10% off!");
      calculateTotal(cartItems);
    } else {
      setAppliedPromo(null);
      toast.error("Invalid promo code");
      setDiscount(0);
      calculateTotal(cartItems);
    }
  };

  const updateQuantity = async (id, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await API.post(`/api/cart/update`, { id, quantity: newQuantity });
      fetchCart();
    } catch (err) {
      console.error("❌ Update qty error:", err);
      toast.error("Error updating quantity");
    }
  };

  const deleteCartItem = async (id) => {
    if (!window.confirm("Do you want to remove this item from cart?")) return;
    try {
      await API.post(`/api/cart/remove`, { id });
      fetchCart();
    } catch (err) {
      console.error("❌ Delete item error:", err);
      toast.error("Error deleting item");
    }
  };

  // ---- Razorpay Checkout ----
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      toast.warning("Cart is empty.");
      return;
    }

    const res = await loadRazorpayScript();
    if (!res) {
      toast.error("Razorpay SDK failed to load.");
      return;
    }

    try {
      const response = await API.post("/api/payment/create-order", {
        amount: grandTotal,
        currency: "INR",
        username,
      });

      const { orderId, razorpayKey } = response.data;

      const options = {
        key: razorpayKey,
        amount: grandTotal * 100,
        currency: "INR",
        name: "My Shop",
        description: "Order Payment",
        order_id: orderId,
        handler: async (paymentRes) => {
          try {
            await API.post("/api/payment/verify", {
              razorpayPaymentId: paymentRes.razorpay_payment_id,
              razorpayOrderId: paymentRes.razorpay_order_id,
              razorpaySignature: paymentRes.razorpay_signature,
              username,
            });

            await API.post("/api/cart/checkout", { username });

            toast.success("✅ Payment successful! Cart cleared.");
            setCartCount(0);
            setPromoCode("");
            setAppliedPromo(null);
            fetchCart();
          } catch (verifyErr) {
            console.error("❌ Verify/checkout error:", verifyErr);
            toast.error("Payment succeeded but verification failed.");
          }
        },
        theme: { color: "#3399cc" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("❌ Payment error:", err);
      toast.error("Payment failed, please try again.");
    }
  };

  return (
    <div className="cart-container container my-4">
      <ToastContainer position="top-right" autoClose={3000} />
      <h2 className="mb-3">Your Cart</h2>
      <p>
        <strong>User:</strong> {username || "Not logged in"}
      </p>

      {msg && <div className="alert alert-info">{msg}</div>}

      {cartItems.length === 0 && !msg && (
        <div className="alert alert-secondary">Your cart is empty.</div>
      )}

      {cartItems.length > 0 && (
        <div className="row mt-4">
          {/* LEFT: Cart Items */}
          <div className="col-lg-8 col-md-12 mb-4" data-aos="fade-right">
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Product</th>
                    <th>Options</th>
                    <th>Price</th>
                    <th style={{ width: "160px" }}>Quantity</th>
                    <th>Subtotal</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => {
                    const price = item?.product?.price || 0;
                    const quantity = item.quantity || 0;
                    const subtotal = price * quantity;
                    return (
                      <tr key={item.id}>
                        <td className="d-flex align-items-center">
                          <img
                            src={item.selectedImage || item.product.imageUrl}
                            alt={item.product.name}
                            style={{
                              width: "60px",
                              height: "60px",
                              objectFit: "cover",
                              marginRight: "12px",
                              borderRadius: "6px",
                            }}
                          />
                          <div>
                            <div>{item.product.name}</div>
                            <div
                              className="text-muted"
                              style={{ fontSize: "0.85rem" }}
                            >
                              ₹{price}
                            </div>
                          </div>
                        </td>
                        <td>
                          {item.selectedRam && (
                            <small>
                              <strong>RAM:</strong> {item.selectedRam}
                            </small>
                          )}
                          {item.selectedStorage && (
                            <small className="d-block">
                              <strong>Storage:</strong> {item.selectedStorage}
                            </small>
                          )}
                          {item.selectedColor && (
                            <small className="d-block">
                              <strong>Color:</strong> {item.selectedColor}
                            </small>
                          )}
                        </td>
                        <td>₹{price}</td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <button
                              className="btn btn-sm btn-outline-secondary"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              disabled={item.quantity <= 1}
                            >
                              −
                            </button>
                            <span>{quantity}</span>
                            <button
                              className="btn btn-sm btn-outline-secondary"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td>
                          <strong>₹{subtotal.toFixed(2)}</strong>
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => deleteCartItem(item.id)}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* RIGHT: Payment Summary */}
          <div className="col-lg-3 col-md-11" data-aos="fade-left">
            <div className="summary-breakdown">
              <h5>Payment Summary</h5>
              <p className="mb-1">Base Total: ₹{total.toFixed(2)}</p>
              <p className="mb-1">GST (12%): ₹{gst.toFixed(2)}</p>
              <p className="mb-1">
                Delivery Charges: ₹{deliveryCharge.toFixed(2)}
              </p>
              {discount > 0 && (
                <p className="mb-1 text-success">
                  Promo Discount: −₹{discount.toFixed(2)}
                </p>
              )}
              <h4>Grand Total: ₹{grandTotal.toFixed(2)}</h4>

              <div className="mt-3">
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Enter Promo Code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <button
                  className="btn btn-outline-primary w-100"
                  onClick={applyPromo}
                >
                  Apply Promo
                </button>
              </div>

              <button
                className="btn btn-primary btn-lg w-100 mt-3"
                onClick={handleCheckout}
                disabled={grandTotal <= 0}
              >
                Pay with Razorpay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
