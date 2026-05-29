"use client";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot__shine" aria-hidden="true">SHINE&nbsp;ON</div>

      <div className="foot__grid">
        <div className="foot__col foot__col--news">
          <h2 className="display">
            Subscribe to<br />Newsletter
          </h2>
          <p>Exciting news and inspiration on all things lighting — straight to your inbox.</p>
          <form className="foot__form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="EMAIL" required />
            <button type="submit">SUBMIT</button>
          </form>
          <label className="foot__privacy">
            <input type="checkbox" /> I accept the <a href="#">privacy policy</a>
          </label>
        </div>

        <div className="foot__col">
          <h4>Services</h4>
          <ul>
            <li><a href="#">Jewellery</a></li>
            <li><a href="#">The Archive</a></li>
            <li><a href="#">Client Diaries</a></li>
            <li><a href="#">Style Guide</a></li>
            <li><a href="#">Our Crafts</a></li>
            <li><a href="#">Blogs</a></li>
          </ul>
        </div>

        <div className="foot__col foot__col--touch">
          <h4>Get in Touch</h4>
          <address>
            Shop No. 3, 43, Forbes St, behind<br />Rhythm House, Kala Ghoda, Fort,<br />Mumbai,
            Maharashtra 400001
          </address>
          <p className="foot__contact">
            <svg viewBox="0 0 24 24" width="14" height="14">
              <path d="M6.6 10.8a15.5 15.5 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1-.3 1.1.4 2.3.5 3.5.5.6 0 1.1.5 1.1 1.1V20c0 .6-.5 1.1-1.1 1.1C9.6 21.1 2.9 14.4 2.9 6.1 2.9 5.5 3.4 5 4 5h3.5C8.1 5 8.6 5.5 8.6 6.1c0 1.2.2 2.4.5 3.5.1.4 0 .7-.3 1l-2.2 2.2z" fill="currentColor" />
            </svg>
            +91 8302074284
          </p>
          <p className="foot__contact">
            <svg viewBox="0 0 24 24" width="14" height="14">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor" />
            </svg>
            <a href="mailto:info@bhavyaramesh.com">info@bhavyaramesh.com</a>
          </p>
          <div className="foot__social">
            <a href="#" aria-label="Instagram"><img src="/assets/img/social-instagram.png" alt="" /></a>
            <a href="#" aria-label="Facebook"><img src="/assets/img/social-facebook.png" alt="" /></a>
            <a href="#" aria-label="YouTube"><img src="/assets/img/social-youtube.png" alt="" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
