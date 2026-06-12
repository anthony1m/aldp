import Footer from "../components/footer";
import Navbar from "../components/navbar";
import OurCoreValues from "../components/ourcorevalues";
import TheExpansion from "../components/theexpansion";
import StrategicObjective from "../components/strategicObjectives";
import { getAboutUsPage } from "../../lib/api";
import { mediaUrl } from "../../lib/media";
import "./aboutus.css";

export default async function AboutPage() {
  const data = await getAboutUsPage();

  const expansions = data.theExpansion ?? [];
  const coreValues = data.ourValues ?? [];
  const leaders = data.singaporeLeadership ?? [];
  const objectivesGroup = data.strategicObjectives;
  const objectives = Array.isArray(objectivesGroup)
    ? objectivesGroup
    : objectivesGroup?.items ?? [];
  const objectivesTitle = Array.isArray(objectivesGroup)
    ? "STRATEGIC OBJECTIVES"
    : objectivesGroup?.title ?? "STRATEGIC OBJECTIVES";

  const expansionIntro = expansions.find(
    (item) => item.title?.trim().toLowerCase() === "the expansion"
  );
  const expansionItems = expansions.filter(
    (item) => item.id !== expansionIntro?.id
  );

  return (
    <>
      <Navbar />

      <main>
        <section id="about" className="aboutus-mainbanner">
          <div>
            <h1 className="aboutus-title">{data.aboutUsBanner?.title}</h1>
          </div>
        </section>

        <section className="grouphistory-section">
          <div className="grouphistory-header">
            <h1 className="grouphistory-title">{data.groupHistory?.title}</h1>
            {data.groupHistory?.description ? (
              <p className="grouphistory-description">
                {data.groupHistory.description}
              </p>
            ) : null}
          </div>
          <div className="grouphistory-image-wrapper">
            {data.groupHistory?.imageURL ? (
              <img
                src={mediaUrl(data.groupHistory.imageURL)}
                className="grouphistory-img"
                alt={data.groupHistory?.title ?? "Group history"}
              />
            ) : null}
          </div>
        </section>

        <section className="theexpansion-section">
          <div>
            <h1 className="theexpansion-h1">{expansionIntro?.title}</h1>
            {expansionIntro?.description ? (
              <p className="theexpansion-description">
                {expansionIntro.description}
              </p>
            ) : null}
          </div>

          <TheExpansion items={expansionItems} />
        </section>

        <section className="ourcorevalues-section">
          <div>
            <h1 className="ourcorevalues-title">OUR CORE VALUES</h1>
          </div>

          <div className="ourcorevalues-list">
            {coreValues.map((value, index) => (
              <OurCoreValues
                key={value.id ?? `${value.title}-${index}`}
                title={value.title}
                description={value.description}
              />
            ))}
          </div>
        </section>

        <section className="strategicpresence-section">
          <div className="strategicpresence-div">
            <h1 className="strategicpresence-title">
              {data.strategicPresence?.title}
            </h1>
            {data.strategicPresence?.description ? (
              <p className="strategicpresence-description">
                {data.strategicPresence.description}
              </p>
            ) : null}
            {data.strategicPresence?.imageURL ? (
              <img
                src={mediaUrl(data.strategicPresence.imageURL)}
                className="map-img"
                alt={data.strategicPresence?.title ?? "Strategic presence"}
              />
            ) : null}
          </div>
        </section>

        <section className="strategic-section">
          <div className="strategic-image-box">
            <img
              src="/uploads/strategic-role.png"
              className="strategic-img"
              alt="Strategic role"
            />
          </div>

          <div className="strategic-content"> 
            <h1>STRATEGIC ROLE WITHIN THE GROUP</h1>
            <p className="strategic-intro">
              The Singapore subsidiary plays a central role in the group’s international development by acting as a
            </p>
            <p className="strategic-bold">
              Financial hub for mobilizing institutional capital, sovereign funds, private equity, venture capital, and family offices. <br/><br/>Platform for innovation enabling the integration of emerging technologies into African markets.<br/><br/>Commercial and strategic interface linking Asia with Africa, Europe, and the Middle East.<br/><br/>Regional coordination center for structuring industrial, logistical, and technological partnerships.
            </p>
          </div>
        </section>

        <section className="leadership-section">
          <div className="leadership-container">
            <h1 className="leadership-title">SINGAPORE&apos;S LEADERSHIP</h1>

            <div className="leadership-intro-grid">
              <p>
                The Singapore entity is jointly owned by Chairman Amadou Lamine
                Diop and CEO Ababacar Seck, who share leadership and operational
                responsibilities. This shared governance model is central to the
                credibility and recognition of the company among local
                authorities and international partners.
              </p>

              <p>
                The team is further strengthened by Executive Director Mr. Lim
                See Yeng, a seasoned Swiss-German and Singaporean banking
                professional. His deep expertise, regulatory knowledge and
                long-standing reputation across Asian business circles play a
                pivotal role in structuring, securing and executing major
                transactions from Singapore and Hong Kong.
              </p>

              <p>
                Together, this leadership team positions ALD & Partners
                Singapore Pte. Ltd. as a trusted platform for corporate finance
                advisory, strategic investments and cross-continental
                partnerships. Through digital, economic and financial
                collaboration, the firm is strengthening ties between Africa and
                Asia and supporting the integration of emerging global blocs such
                as the BRICS.
              </p>
            </div>

            <div className="leadership-cards">
              {leaders.map((leader, index) => {
                const title = leader.title ?? "Leader";
                const image = mediaUrl(leader.imageURL);

                return (
                  <article
                    className="leader-card"
                    key={leader.id ?? `${title}-${index}`}
                  >
                    {image ? (
                      <img src={image} alt={title} className="leader-img" />
                    ) : null}
                    <h2>{title}</h2>
                    {leader.description ? <p>{leader.description}</p> : null}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="objectives-section">
          <div className="objectives-title">
            <h1>
              {objectivesTitle}
            </h1>
            <span></span>
          </div>

          <div className="objectives-list">
            {objectives.map((objective, index) => (
              <StrategicObjective
                key={objective.id ?? `${objective.title}-${index}`}
                image={mediaUrl(objective.imageURL)}
                alt={
                  objective.title ??
                  objective.description ??
                  "Strategic objective"
                }
                title={objective.title ?? objective.description}
              />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
