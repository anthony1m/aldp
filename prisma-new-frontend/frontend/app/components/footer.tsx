export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo-area">
          <img
            src="/uploads/ald-logo.png"
            alt="ALD & Partners logo"
            className="footer-logo"
          />
        </div>

        <div className="footer-links">
          <h3>QUICK ACCESS</h3>

          <a href="/home">HOME</a>
          <a href="/about">ABOUT US</a>
          <a href="/singapore">SINGAPORE</a>
          <a href="/partners">OUR PARTNERS</a>
          <a href="/contactus">CONTACT US</a>
        </div>

        <div className="footer-contact">
          <h3>CONTACT INFORMATION</h3>

          <div className="footer-contact-row">
            <div>
              <h4>Senegal</h4>
              <p>☎ +221 77 569 99 47</p>
              <p>
                📍 Old Airport LSS Ngor Almadies Road
                <br />
                Next to Total Head Quarters
                <br />
                Dakar, Senegal
              </p>
            </div>

            <div>
              <h4>Singapore</h4>
              <p>☎ +65 9077 1678</p>
              <p>
                📍 JustCo @ Marina Square
                <br />
                6 Raffles Boulevard, Marina Square
                <br />
                Singapore 039594
              </p>
            </div>
          </div>

          <div className="footer-line"></div>

          <div className="footer-emails">
            <p>✉ L.diop@aldp-group</p>
            <p>ALD@aldp-group.com</p>
          </div>
        </div>
      </div>

      <p className="footer-copy">
        © 2025 ALD&Partners. All Rights Reserved.
      </p>
    </footer>
  );
}
