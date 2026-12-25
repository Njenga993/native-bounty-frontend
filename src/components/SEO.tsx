import { Helmet } from "react-helmet-async";
import { CONTACT } from "../data/site";

const SITE = "https://www.nativebounty.co.ke";

const PAGES = {
  home: {
    path: "/",
    title: "Native Bounty | Indigenous food baskets, delivered in Kenya",
    description:
      "Managu, terere, nduma and more from trained Kenyan smallholder farmers. Subscribe to a weekly, fortnightly or monthly basket for your home or institution.",
  },
  about: {
    path: "/about",
    title: "About Native Bounty | Fair markets for Kenya's indigenous foods",
    description:
      "Native Bounty partners with smallholder farmers who grow indigenous crops, and brings the harvest to households and institutions.",
  },
  services: {
    path: "/products-services",
    title: "Baskets and services | Native Bounty",
    description:
      "Household, Premium and Institutional baskets of indigenous vegetables, fruits, herbs and root crops, plus farmer training, aggregation and consultancy.",
  },
  contact: {
    path: "/contact",
    title: "Contact Native Bounty | Order a basket or partner with us",
    description:
      "Order an indigenous food basket, partner as a farmer or ask a question. Based in Gilgil, Nakuru County.",
  },
  notFound: { path: "", title: "Page not found | Native Bounty", description: "" },
};

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Native Bounty",
  url: SITE,
  image: `${SITE}/images/og-image.jpg`,
  telephone: CONTACT.tel,
  email: CONTACT.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Off Nakuru–Nairobi Highway, Kariandusi Area",
    addressLocality: "Gilgil",
    addressRegion: "Nakuru County",
    addressCountry: "KE",
  },
  openingHours: ["Mo-Fr 08:00-17:00", "Sa 09:00-16:00"],
  areaServed: "Kenya",
};

const SEO = ({ page }: { page: keyof typeof PAGES }) => {
  const { path, title, description } = PAGES[page];
  if (page === "notFound")
    return (
      <Helmet>
        <title>{title}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
    );
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={SITE + path} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Native Bounty" />
      <meta property="og:locale" content="en_KE" />
      <meta property="og:url" content={SITE + path} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${SITE}/images/og-image.jpg`} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json">{JSON.stringify(business)}</script>
    </Helmet>
  );
};

export default SEO;
