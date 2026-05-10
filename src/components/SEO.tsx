import { Helmet } from 'react-helmet-async';
import { businessInfo } from '../data/businessInfo';

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
}

export function SEO({ title, description, path }: SEOProps) {
  const fullTitle = title ? `${title} | ${businessInfo.name}` : `${businessInfo.name} | Professional Cleaning in Lahore`;
  const fullDesc = description || businessInfo.description;
  const url = `https://lahoredeepcleaners.com${path || ''}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={fullDesc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDesc} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDesc} />
    </Helmet>
  );
}
