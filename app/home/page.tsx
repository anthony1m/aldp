import Navbar from "../components/navbar";
import Footer from "../components/footer";
import TeamMembersSection from "../components/team-members";
export default function HomePage() {
  return (
    <>
    <Navbar />
      

      <main>
         <section id="home" className="home-mainbanner">
          <div className="home-mainbanner-content">
           <h1>ONE AMBITION,<br />ONE VISION,<br />ONE GLOBAL REACH.</h1>
           <p>Founded in Senegal in 2014, ALD & Partners is a commercial, industrial, and <br />financial group active in several high-impact sectors: real estate, energy, finance, <br />logistics, healthcare, agribusiness, trading, digital and new technologies.</p>
          </div>
        </section>
        <section className="whoweare-section"> 
          <div> 
            <h1 className="whoweare">WHO WE ARE</h1>
            <p className="whoweare-description">Founded in 2014 in Dakar, ALD & Partners <br />was created with a clear ambition: to <br />structure, finance, and support high-impact <br />projects that will contribute to the <br />emergence of African leaders.</p>
          </div>
          <div> 
            <img src="/uploads/whoweare.png" className="whoweare-img"   alt="Who We Are Image" />
          </div>
          <div> 

          </div>
        </section>
        <section className="ourmission-section">
<div>
  <img src="/uploads/ourmission-vector1.png" className="ourmission-img" alt="Our Mission Image" />
  <h1 className="ourmission-h">OUR MISSION</h1>
  <p className="ourmission-description">Our mission is to develop, finance, and structure <br />high-impact projects in key sectors by bringing <br />together local and international expertise, best <br />practices, and innovative business models.<br />
Through investment and strategic advice, we <br />support ambitious companies, forward-looking <br />initiatives, and ecosystems that encourage inclusive, <br />responsible, and sustainable growth.</p>
  </div>

<div>
  <img src="/uploads/ourmission-vector2.png" className="ourmission-img" alt="Our Mission Image" />
  <h1 className="ourmission-h">OUR VISION</h1>
  <p className="ourmission-description">Build and support the emergence of African<br />economic leaders who can compete globally while<br />contributing to sustainable development, shared<br />value creation, and improved quality of life. <br />

<br />The aim is to serve as a strategic bridge between<br />Africa and the rest of the world, especially Europe, <br />the Middle East, and Asia, by connecting talent,<br />capital, innovation, and opportunity.</p>
  </div>

          </section>
          <section className="ourservices-section">
            <div className="ourservices-header">
              <h1 className="ourservices-title">OUR SERVICES</h1>
            </div>

            <div className="ourservices-list">
              <div className="ourservices-card">
                <img src="/uploads/ourservices1.jpg" className="ourservices-img" alt="Real estate development" />
                <h2 className="ourservices-h">REAL ESTATE DEVELOPMENT</h2>
                <p className="ourservices-description">Residential and mixed-use projects</p>
              </div>

              <div className="ourservices-card">
                <img src="/uploads/ourservices2.jpg" className="ourservices-img" alt="Trading and import export" />
                <h2 className="ourservices-h">TRADING & IMPORT/EXPORT</h2>
                <p className="ourservices-description">Consumer goods and various merchandise</p>
              </div>

              <div className="ourservices-card">
                <img src="/uploads/ourservices3.jpg" className="ourservices-img" alt="Logistics and transport" />
                <h2 className="ourservices-h">LOGISTICS & TRANSPORT</h2>
                <p className="ourservices-description">Regional distribution and supply chain services</p>
              </div>
            </div>
          </section>
          <TeamMembersSection />
          <section className="ourprojects-section">
<div className="ourprojects-header">
  <h1 className="ourprojects-title">OUR PROJECTS</h1>
  </div>

  <div className="ourprojects-list">
    <div className="ourprojects-card">
      <img src="/uploads/ourprojects1.jpg" className="ourprojects-img" alt="ALD & Partners Headquarters" />
      <h2 className="ourprojects-name">ALD & Partners Headquarters</h2>
    </div>

    <div className="ourprojects-card">
      <img src="/uploads/ourprojects2.jpg" className="ourprojects-img" alt="Logistics Hub in Abidjan" />
      <h2 className="ourprojects-name">Logistics Hub in Abidjan</h2>
    </div>

    <div className="ourprojects-card">
      <img src="/uploads/ourprojects3.jpg" className="ourprojects-img" alt="Renewable Energy Plant in Dakar" />
      <h2 className="ourprojects-name">Renewable Energy Plant in Dakar</h2>
      
    </div>
  </div>



            </section>
      </main>
        <Footer />
    </>
  );
}
