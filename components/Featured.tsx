"use client";

import { formatPrice, type Product } from "@/lib/content";
import { useStore } from "@/store/useStore";

export default function Featured({ product }: { product: Product }) {
  const isGold = useStore((s) => s.isGold);
  const toggleGold = useStore((s) => s.toggleGold);
  const addToCart = useStore((s) => s.addToCart);

  const goldImg = product.images.gold ?? product.images.silver;

  return (
    <section className="ftr">
      <div className="ftr__col ftr__col--left">
        <article className={`prodcard${isGold ? " is-gold" : ""}`}>
          <div className="prodcard__head">
            <span className="prodcard__stars" aria-label="5 stars">★★★★★</span>
            <button
              className="prodcard__add"
              aria-label="Add to cart"
              onClick={() =>
                addToCart({
                  id: product.id,
                  title: product.title,
                  variant: isGold ? "gold" : "silver",
                  price: formatPrice(product.price),
                  image: isGold ? goldImg : product.images.silver,
                })
              }
            >
              <svg viewBox="0 0 24 24" width="14" height="14">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="prodcard__art">
            <img
              className="prodcard__variant prodcard__variant--silver"
              src={product.images.silver}
              alt={`${product.title} — silver`}
            />
            <img
              className="prodcard__variant prodcard__variant--gold"
              src={goldImg}
              alt={`${product.title} — gold`}
            />
          </div>
          <div className="prodcard__foot">
            <div className="prodcard__row">
              <h3 className="prodcard__name">{product.title}</h3>
              <label className="toggle" aria-label="Toggle silver / gold">
                <input
                  type="checkbox"
                  className="toggle__input"
                  checked={isGold}
                  onChange={toggleGold}
                />
                <span className="toggle__track"><span className="toggle__thumb" /></span>
              </label>
            </div>
            <p className="prodcard__desc">{product.description}</p>
            <p className="prodcard__price">{formatPrice(product.price)}</p>
          </div>
        </article>
      </div>

      <div className="ftr__col ftr__col--right">
        <h2 className="display ftr__title">
          Built from mythology.<br />Designed for now.
        </h2>
        <div className="about">
          <img className="about__img" src="/assets/img/founder.png" alt="Bhavya Ramesh" />
          <p className="about__copy">
            Established in 2018, Bhavya Ramesh is dedicated to the artistry of traditional jewelry
            making. Led by founder Bhavya Ramesh, we prioritize the human touch, supporting local
            artisans who craft each piece with meticulous attention to detail, ensuring that our
            jewelry is not only desirable but also meant to be cherished and passed down through
            generations.
          </p>
        </div>
        <a className="arrow-out" href="#" aria-label="Learn more">
          <img src="/assets/icons/arrow_outward.svg" alt="" />
        </a>
      </div>

      <div className="ftr__eyebrows">
        <span>01 / New Arrivals</span>
        <span>02 / Why We Exist</span>
      </div>
    </section>
  );
}
