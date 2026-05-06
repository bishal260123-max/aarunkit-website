import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
}

const APP_URL = import.meta.env.VITE_APP_URL || "https://aarunkit.com";

export default function SEO({ 
  title = "Aarunkit Enterprise | Industrial Solutions", 
  description = "Premium industrial solutions for structural waterproofing and water treatment solutions. Experts in RO plants, swimming pools, and construction integrity.",
  canonical = APP_URL,
  ogType = "website",
  ogImage = `${APP_URL}/logo.jpg`
}: SEOProps) {
  const fullTitle = title.includes("Aarunkit") ? title : `${title} | Aarunkit Enterprise`;

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonical} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Accessibility & Mobile */}
      <meta name="theme-color" content="#030712" />
      <meta name="robots" content="index, follow" />
    </Helmet>
  );
}
