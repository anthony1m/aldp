import Navbar from "../components/navbar";
import Footer from "../components/footer";
import TeamMembersSection from "../components/team-members";
import { getHomePage } from "../../lib/api";
import { mediaUrl } from "@/lib/media";

export default async function HomePage() {
  const data = await getHomePage();
const services = data.services ?? [];
  return (
    <>
    <Navbar />
      

      <main>
         <section id="home" className="home-mainbanner">
          <div className="home-mainbanner-content">
           <h1>{data.mainBanner?.title}</h1>
           <p>{data.mainBanner?.description}</p>
          </div>
        </section>
        <section className="whoweare-section"> 
          <div> 
            <h1 className="whoweare">{data.whoWeAre?.title}</h1>
            <p className="whoweare-description">{data.whoWeAre?.description}</p>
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
  <h1 className="ourmission-h">{data.mission?.title}</h1>
  <p className="ourmission-description">{data.mission?.description}</p>
  </div>

<div>
  <img src="/uploads/ourmission-vector2.png" className="ourmission-img" alt="Our Mission Image" />
  <h1 className="ourmission-h">{data.mission?.title}</h1>
  <p className="ourmission-description">Build and support the emergence of African<br />economic leaders who can compete globally while<br />contributing to sustainable development, shared<br />value creation, and improved quality of life. <br />

<br />The aim is to serve as a strategic bridge between<br />Africa and the rest of the world, especially Europe, <br />the Middle East, and Asia, by connecting talent,<br />capital, innovation, and opportunity.</p>
  </div>

          </section>
          <section className="ourservices-section">
            <div className="ourservices-header">
              <h1 className="ourservices-title">OUR SERVICES</h1>
            </div>

            
              <div className="ourservices-list">
                {services.map((service, index) => (
                  <div className="ourservices-card" key={service.id ?? service.title ?? index}>
                    <img
                      src={mediaUrl(service.imageURL)}
                      className="ourservices-img"
                      alt={service.title ?? "Service image"}
                    />
                    <h2 className="ourservices-h">{service.title}</h2>
                    <p className="ourservices-description">{service.description}</p>
                  </div>
                ))}
            </div>
          </section>
           <TeamMembersSection members={data.homeTeamMembers} />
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
