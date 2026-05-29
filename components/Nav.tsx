"use client";

import { useEffect, useState } from "react";
import { jewelleryMega } from "@/lib/content";
import { useStore } from "@/store/useStore";
import MobileNav from "./MobileNav";
import CartDrawer from "./CartDrawer";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hero, setHero] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  
  const cartCount = useStore((s) => s.cart.length);
  const setCartOpen = useStore((s) => s.setCartOpen);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setHero(y < window.innerHeight * 0.6);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`nav${scrolled ? " is-scrolled" : ""}${hero ? " is-hero" : ""}`}>
        <a className="nav__logo" href="#" aria-label="Bhavya Ramesh">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/img/logo.png" alt="" />
        </a>

        <nav className="nav__primary" aria-label="Primary">
          <ul>
            <li className="has-mega">
              <a href="#">Jewellery</a>
              <div className="mega" role="menu">
                <ul>
                  {jewelleryMega.map((item) => (
                    <li key={item}>
                      <a href="#">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            <li><a href="#">The Archive</a></li>
            <li><a href="#">Gifts</a></li>
            <li><a href="#">The BR Community</a></li>
            <li><a href="#">Our Atelier</a></li>
            <li><a href="#">BR Journal</a></li>
          </ul>
        </nav>

        <div className="nav__icons">
          <button aria-label="Search"><img src="/assets/icons/search.svg" alt="" /></button>
          <button aria-label="Account"><img src="/assets/icons/account_circle.svg" alt="" /></button>
          <button aria-label={`Cart (${cartCount})`} onClick={() => setCartOpen(true)}>
            <img src="/assets/icons/add_shopping_cart.svg" alt="" />
          </button>
          <button
            className="nav__hamburger"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <img src="/assets/icons/dehaze_menu.svg" alt="" />
          </button>
        </div>
      </header>

      <MobileNav isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <CartDrawer />
    </>
  );
}
