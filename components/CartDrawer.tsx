"use client";

import { useStore } from "@/store/useStore";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

export default function CartDrawer() {
  const cart = useStore((s) => s.cart);
  const isOpen = useStore((s) => s.cartOpen);
  const setIsOpen = useStore((s) => s.setCartOpen);
  const removeFromCart = useStore((s) => s.removeFromCart);

  // Calculate total price
  const total = cart.reduce((sum, item) => {
    // Strip "Rs. " or "Rs." and commas to parse float
    const val = parseFloat(item.price.replace(/[^\d.]/g, ""));
    return sum + (isNaN(val) ? 0 : val);
  }, 0);

  // Format currency
  const formatValue = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  // Prevent scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />

          {/* Drawer Panel */}
          <motion.div
            className="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div className="cart-drawer__header">
              <h3>Your Cart ({cart.length})</h3>
              <button
                className="cart-drawer__close"
                onClick={() => setIsOpen(false)}
                aria-label="Close cart"
              >
                <img src="/assets/icons/close.svg" alt="Close" />
              </button>
            </div>

            <div className="cart-drawer__content">
              {cart.length === 0 ? (
                <div className="cart-drawer__empty">
                  <p>Your cart is empty.</p>
                  <button className="cta cta--pink" onClick={() => setIsOpen(false)}>
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="cart-drawer__list">
                  {cart.map((item, idx) => (
                    <div key={`${item.id}-${item.variant}-${idx}`} className="cart-drawer__item">
                      <div className="cart-drawer__item-img">
                        <img src={item.image} alt={item.title} />
                      </div>
                      <div className="cart-drawer__item-info">
                        <h4>{item.title}</h4>
                        <span className="cart-drawer__item-variant">
                          Variant: <strong style={{ textTransform: "capitalize" }}>{item.variant}</strong>
                        </span>
                        <span className="cart-drawer__item-price">{item.price}</span>
                      </div>
                      <button
                        className="cart-drawer__item-remove"
                        onClick={() => removeFromCart(item.id, item.variant)}
                        aria-label="Remove item"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-drawer__footer">
                <div className="cart-drawer__summary">
                  <span>Subtotal</span>
                  <strong>{formatValue(total)}</strong>
                </div>
                <p className="cart-drawer__shipping-note">
                  Shipping, taxes, and discounts calculated at checkout.
                </p>
                <button
                  className="cta cta--pink w-full"
                  onClick={() => alert("Proceeding to checkout simulator...")}
                >
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
