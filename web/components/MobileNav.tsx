"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { jewelleryMega } from "@/lib/content";

type MobileNavProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const [jewelleryOpen, setJewelleryOpen] = useState(false);

  // Prevent background scrolling when menu is open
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
            className="mobilenav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Sidebar Menu Panel */}
          <motion.div
            className="mobilenav-drawer"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div className="mobilenav-drawer__header">
              <a className="mobilenav-drawer__logo" href="#" onClick={onClose}>
                <img src="/assets/img/logo.png" alt="Bhavya Ramesh" />
              </a>
              <button
                className="mobilenav-drawer__close"
                onClick={onClose}
                aria-label="Close menu"
              >
                <img src="/assets/icons/close.svg" alt="Close" />
              </button>
            </div>

            <nav className="mobilenav-drawer__nav">
              <ul>
                <li className="mobilenav-drawer__item-parent">
                  <button
                    className="mobilenav-drawer__trigger"
                    onClick={() => setJewelleryOpen(!jewelleryOpen)}
                  >
                    <span>Jewellery</span>
                    <span className={`mobilenav-drawer__arrow-icon ${jewelleryOpen ? "is-open" : ""}`}>
                      ▼
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {jewelleryOpen && (
                      <motion.ul
                        className="mobilenav-drawer__submenu"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        {jewelleryMega.map((item) => (
                          <li key={item}>
                            <a href="#" onClick={onClose}>
                              {item}
                            </a>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
                <li>
                  <a href="#" onClick={onClose}>
                    The Archive
                  </a>
                </li>
                <li>
                  <a href="#" onClick={onClose}>
                    Gifts
                  </a>
                </li>
                <li>
                  <a href="#" onClick={onClose}>
                    The BR Community
                  </a>
                </li>
                <li>
                  <a href="#" onClick={onClose}>
                    Our Atelier
                  </a>
                </li>
                <li>
                  <a href="#" onClick={onClose}>
                    BR Journal
                  </a>
                </li>
              </ul>
            </nav>

            <div className="mobilenav-drawer__footer">
              <div className="mobilenav-drawer__socials">
                <a href="#"><img src="/assets/img/social-instagram.png" alt="Instagram" /></a>
                <a href="#"><img src="/assets/img/social-facebook.png" alt="Facebook" /></a>
                <a href="#"><img src="/assets/img/social-youtube.png" alt="YouTube" /></a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
