import Footer from "../components/footer";
import Navbar from "../components/navbar";
import OurCoreValues from "../components/ourcorevalues";
import TheExpansion from "../components/theexpansion";
import StrategicObjective from "../components/strategicObjectives";
import "./aboutus.css";

export default function AboutPage() {
    return (
        <>
        <Navbar />
       
<main>
         <section id="about" className="aboutus-mainbanner"> 
          <div> 
            <h1 className="aboutus-title">ABOUT US</h1>
          
          </div>
          
            </section>
            <section className="grouphistory-section">
              <div className="grouphistory-header">
                <h1 className="grouphistory-title">OUR GROUP&apos;S HISTORY</h1>
                <p className="grouphistory-description"> Founded in 2014 in Dakar, ALD & Partners <br />was created with a clear ambition: to <br />structure, finance, and support high-impact <br/>projects that will contribute to the <br/>emergence of African leaders.<br/><br/>Its founder, Amadou Lamine DIOP, formerly<br/>Director of Audit and Advisory at KPMG<br/>Senegal from 2003 to 2019, chose to put <br/>financial and strategic expertise at the<br/>service of sustainable and forward-looking<br/>development.  </p>
              </div>
              <div className="grouphistory-image-wrapper">
                <img src="/uploads/grouphistory.png" className="grouphistory-img" alt="Group History Image" />
                </div>
              </section>
              <section className="theexpansion-section">  
                <div> 
                  <h1 className="theexpansion-h1">THE EXPANSION</h1>
                  <p className="theexpansion-description">The expansion is driven by strategic <br/>partnerships and hubs. To amplify its <br/>impact, the group gradually expanded <br/>beyond Senegal, establishing a presence <br/>or representation in several countries </p>
                </div>
                
                <TheExpansion />
              </section>
              <section className="ourcorevalues-section"> 
                <div> 
                  <h1 className="ourcorevalues-title">OUR CORE VALUES</h1>
                </div>

                <div className="ourcorevalues-list">
                  <OurCoreValues
                    title="INTEGRITY"
                    description="Transparency, ethics, and accountability guide every decision we make."
                  />
                  <OurCoreValues
                    title="SUSTAINABLE IMPACT"
                    description="We prioritize projects that create economic, social, and environmental value."
                  />
                  <OurCoreValues
                    title="EXCELLENCE & INNOVATION"
                    description="We aim for high standards and consider innovation a driver of transformation."
                  />
                  <OurCoreValues
                    title="PARTNERSHIP & COLLABORATION"
                    description="We believe in collective strength, synergy, and win-win alliances."
                  />
                  <OurCoreValues
                    title="HUMAN COMMITMENT"
                    description="We place people, knowledge, and knowledge transfer at the core of our development."
                  />
                </div>
              </section>
              <section className="strategicpresence-section"> 
                <div className="strategicpresence-div"> 
                  <h1 className="strategicpresence-title">A STRATEGIC PRESENCE AT THE HEART OF ASIA</h1>
                  <p className="strategicpresence-description">Based in Singapore, one of the world’s most dynamic financial and technology <br/>hubs, ALD & Partners Singapore Pte. Ltd. serves as the Asian platform of ALD &<br/>Partners. Its creation reflects a clear ambition: to connect fast-growing African<br/>markets with the leading global centers for investment, innovation, and <br/>economic decision-making. </p>
               <img src="/uploads/map.png" className="map-img" alt="map Image" />
                </div>
              </section>
             <section className="leadership-section">
  <div className="leadership-container">
    <h1 className="leadership-title">SINGAPORE’S LEADERSHIP</h1>

    <div className="leadership-intro-grid">
      <p>
        The Singapore entity is jointly owned by Chairman Amadou Lamine Diop
        and CEO Ababacar Seck, who share leadership and operational
        responsibilities. This shared governance model is central to the
        credibility and recognition of the company among local authorities and
        international partners.
      </p>

      <p>
        The team is further strengthened by Executive Director Mr. Lim See Yeng,
        a seasoned Swiss-German and Singaporean banking professional. His deep
        expertise, regulatory knowledge and long-standing reputation across
        Asian business circles play a pivotal role in structuring, securing and
        executing major transactions from Singapore and Hong Kong.
      </p>

      <p>
        Together, this leadership team positions ALD & Partners Singapore Pte.
        Ltd. as a trusted platform for corporate finance advisory, strategic
        investments and cross-continental partnerships. Through digital,
        economic and financial collaboration, the firm is strengthening ties
        between Africa and Asia and supporting the integration of emerging
        global blocs such as the BRICS.
      </p>
    </div>

    <div className="leadership-cards">
      <article className="leader-card">
        <img
          src="/uploads/leadership1.png"
          alt="Amadou Lamine Diop"
          className="leader-img"
        />
        <h2>AMADOU LAMINE DIOP</h2>
        <p>
          Chairman of the Board of Directors, ALD & Partners and Chairman of
          the Board of Directors, ALD & Partners Singapore Pte Ltd.
        </p>
      </article>

      <article className="leader-card">
        <img
          src="/uploads/leadership2.jpg"
          alt="Lim Yew Seng"
          className="leader-img"
        />
        <h2>LIM YEW SENG</h2>
        <p>
          Special Advisor for Asia and Middle East, ALD & Partners and
          Executive Director, ALD & Partners Singapore Pte. Ltd.
        </p>
      </article>

      <article className="leader-card">
        <img
          src="/uploads/leadership3.jpg"
          alt="Ababacar Seck"
          className="leader-img"
        />
        <h2>ABABACAR SECK</h2>
        <p>
          CEO & Vice-Chairman of the Board of Directors, ALD & Partners and
          CEO & Vice-Chairman of the Board of Directors, ALD & Partners
          Singapore Pte. Ltd.
        </p>
      </article>
    </div>
  </div>
</section>
<section className="objectives-section">
  <div className="objectives-title">
    <h1>
      STRATEGIC
      <br />
      OBJECTIVES
    </h1>
    <span></span>
  </div>

  <div className="objectives-list">
    <StrategicObjective
      image="/uploads/objective1.jpg"
      alt="Attract investments for Africa"
      title="Attract and structure investments for Africa"
    />

    <StrategicObjective
      image="/uploads/objective2.jpg"
      alt="Build partnerships"
      title="Build industrial, technological and institutional partnerships"
    />

    <StrategicObjective
      image="/uploads/objective3.jpg"
      alt="Market access"
      title="Facilitate market access in Asia for African companies and vice versa"
    />

    <StrategicObjective
      image="/uploads/objective4.png"
      alt="Multisector projects"
      title="Develop multisector projects with high strategic and economic value"
    />

    <StrategicObjective
      image="/uploads/objective5.png"
      alt="Global presence"
      title="A Global Presence Driven by a Pan-African Ambition"
    />
  </div>
</section>
            </main>
            <Footer />
            </>
    );
}
