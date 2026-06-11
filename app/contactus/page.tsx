import Navbar from "../components/navbar";
import Footer from "../components/footer";

import "./contactus.css";
export default function ContactUsPage() {
  return (
    <>
    <Navbar />
        <main>
<section id="contactus" className="contactus-mainbanner">
          <div className="contactus-mainbanner-content">
           <h1 className="contactus-title" >CONTACT US</h1>
           
          </div>
        </section>
       <section className="contact-info-section">
  <div className="contact-row">
    <img
      src="/uploads/senegal-contact.jpg"
      alt="Senegal"
      className="contact-img"
    />

    <div className="contact-details">
      <h2>SENEGAL</h2>
      <p>☎ +221 77 569 99 47</p>
      <p>
        📍 Old Airport LSS Ngor Almadies Road <br />
        Next to Total Head Quarters <br />
        Dakar, Senegal
      </p>
      <p>
        ✉ L.diop@aldp-group <br />
        ALD@aldp-group.com
      </p>
    </div>
  </div>

  <div className="contact-row">
    <div className="contact-details">
      <h2>SINGAPORE</h2>
      <p>☎ +65 9077 1678</p>
      <p>
        📍 JustCo @ Marina Square <br />
        6 Raffles Boulevard, Marina Square <br />
        Singapore 039594
      </p>
      <p>
        ✉ L.diop@aldp-group <br />
        ALD@aldp-group.com
      </p>
    </div>

    <img
      src="/uploads/singapore-contact.png"
      alt="Singapore"
      className="contact-img"
    />
  </div>
</section>



     </main>
            <Footer />
    </>
  );
}
