import SEO from "../components/SEO";
import EnquiryForm from "../components/EnquiryForm";
import { CONTACT } from "../data/site";

const Contact = () => (
  <>
    <SEO page="contact" />
    <section className="page page--tight">
      <div className="wrap contact">
        <div className="contact__intro">
          <h1>Let's get your basket started</h1>
          <p>
            Tell us what you need and we'll reply within 2 hours during opening hours.
          </p>
        </div>
        <EnquiryForm />
        <dl>
          <dt>Call or WhatsApp</dt>
          <dd><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></dd>
          <dt>Email</dt>
          <dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd>
          <dt>Visit</dt>
          <dd>{CONTACT.address}</dd>
          <dt>Open</dt>
          <dd>{CONTACT.hours.map((h) => <span key={h}>{h}</span>)}</dd>
        </dl>
      </div>
    </section>
    <iframe
      className="map"
      title="Map of Kariandusi, Gilgil"
      src="https://maps.google.com/maps?q=Kariandusi%2C%20Gilgil%2C%20Kenya&z=13&output=embed"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </>
);

export default Contact;
