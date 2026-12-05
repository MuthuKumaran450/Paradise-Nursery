import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartItems,
  selectCartTotal
} from "../features/CartSlice";

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  const formatPrice = value => `₹${value.toLocaleString("en-IN")}`;

  if (items.length === 0) {
    return (
      <main className="page-shell cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon"><ShoppingBag size={35} /></div>
          <span className="eyebrow">YOUR CART</span>
          <h1>Your cart is waiting to bloom.</h1>
          <p>You haven't added any plants yet. Explore the collection and find something you love.</p>
          <Link to="/plants" className="primary-button">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell cart-page">
      <div className="cart-heading">
        <div>
          <span className="eyebrow">YOUR SELECTION</span>
          <h1>Shopping Cart</h1>
          <p>{items.reduce((sum, item) => sum + item.quantity, 0)} items ready for a new home</p>
        </div>
        <Link to="/plants" className="text-link"><ArrowLeft size={17} /> Continue Shopping</Link>
      </div>

      <div className="cart-layout">
        <section className="cart-items-list">
          {items.map(item => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name}
                onError={event => { event.currentTarget.src = "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800"; }} />
              <div className="cart-item-info">
                <span className="cart-item-category">{item.category}</span>
                <h3>{item.name}</h3>
                <p>Unit price: {formatPrice(item.price)}</p>
                <div className="quantity-control">
                  <button aria-label={`Decrease ${item.name} quantity`} onClick={() => dispatch(decreaseQuantity(item.id))}><Minus size={15} /></button>
                  <span>{item.quantity}</span>
                  <button aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(increaseQuantity(item.id))}><Plus size={15} /></button>
                </div>
              </div>
              <div className="cart-item-end">
                <strong>{formatPrice(item.price * item.quantity)}</strong>
                <button className="delete-button" aria-label={`Remove ${item.name}`} onClick={() => dispatch(removeFromCart(item.id))}>
                  <Trash2 size={17} /> Remove
                </button>
              </div>
            </article>
          ))}
        </section>

        <aside className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-line"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
          <div className="summary-line"><span>Delivery</span><span className="free-label">Free</span></div>
          <div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
          <button className="checkout-button" onClick={() => window.alert("Coming Soon! Checkout will be available shortly.")}>
            Proceed to Checkout
          </button>
          <p className="secure-note">Thank you for choosing Paradise Nursery.</p>
        </aside>
      </div>
    </main>
  );
}