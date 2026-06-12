import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Info, Mail, MapPin, Phone } from "lucide-react";
import { getContactUsPage } from "../../lib/api";
import { mediaUrl } from "../../lib/media";

import "./contactus.css";

export default async function ContactUsPage() {
  const data = await getContactUsPage();
  const contactSections = data.contactUs ?? [];

  return (
    <>
      <Navbar />
      <main>
        <section id="contactus" className="contactus-mainbanner">
          <div className="contactus-mainbanner-content">
            <h1 className="contactus-title">{data.mainBanner?.title}</h1>
          </div>
        </section>

        <section className="contact-info-section">
          {contactSections.map((section, index) => {
            const title = section.title ?? "Contact";
            const image = mediaUrl(section.imageURL);
            const imageElement = image ? (
              <img src={image} alt={title} className="contact-img" />
            ) : null;
            const contactDetails = [
              {
                icon: Phone,
                label: "Phone",
                value: section.phone,
              },
              {
                icon: MapPin,
                label: "Address",
                value: section.address,
              },
              {
                icon: Mail,
                label: "Email",
                value: section.email,
              },
            ].filter((item) => item.value);

            const fallbackDetails =
              contactDetails.length === 0 && section.description
                ? [
                    {
                      icon: Info,
                      label: "Contact details",
                      value: section.description,
                    },
                  ]
                : [];
            const visibleDetails = [...contactDetails, ...fallbackDetails];

            const detailsElement = (
              <div className="contact-details">
                <h2>{title}</h2>
                <div className="contact-detail-list">
                  {visibleDetails.map((detail) => {
                    const Icon = detail.icon;

                    return (
                      <p className="contact-detail-item" key={detail.label}>
                        <Icon className="contact-detail-icon" aria-hidden />
                        <span className="contact-detail-text">
                          {detail.value}
                        </span>
                      </p>
                    );
                  })}
                </div>
              </div>
            );

            return (
              <div
                className="contact-row"
                key={section.id ?? `${title}-${index}`}
              >
                {index % 2 === 0 ? (
                  <>
                    {imageElement}
                    {detailsElement}
                  </>
                ) : (
                  <>
                    {detailsElement}
                    {imageElement}
                  </>
                )}
              </div>
            );
          })}
        </section>
      </main>
      <Footer />
    </>
  );
}
