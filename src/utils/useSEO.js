import { useEffect } from 'react';

export const useSEO = ({
  title,
  description,
  keywords,
  url,
  type = 'website',
  siteName = 'Superbot'
}) => {
  useEffect(() => {
    // 1. Page Title Set Karo
    if (title) {
      document.title = title.includes(siteName) ? title : `${title} | ${siteName}`;
    }

    // Helper Function - Meta Tags Set Karne Ke Liye
    const setMetaTag = (attribute, key, content) => {
      if (!content) return;
      let element = document.querySelector(`meta[${attribute}="${key}"]`);
      if (element) {
        element.setAttribute('content', content);
      } else {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        element.setAttribute('content', content);
        document.head.appendChild(element);
      }
    };

    // 2. Meta Description
    setMetaTag('name', 'description', description);

    // 3. Meta Keywords
    if (keywords) {
      setMetaTag('name', 'keywords', Array.isArray(keywords) ? keywords.join(', ') : keywords);
    }

    // 4. Open Graph Tags (Facebook, LinkedIn)
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:site_name', siteName);
    // if (image) setMetaTag('property', 'og:image', image);
    if (url) setMetaTag('property', 'og:url', url);

    // 5. Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    // if (image) setMetaTag('name', 'twitter:image', image);

    // 6. Additional SEO Tags
    setMetaTag('name', 'robots', 'index, follow');
    setMetaTag('name', 'author', 'Superbot Team');

  }, [title, description, keywords, url, type, siteName]);
};