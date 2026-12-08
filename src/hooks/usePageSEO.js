import { useEffect } from 'react';

export function usePageSEO({ title, description, path = '/' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | MADIX Studio`
      : 'MADIX Studio | Web Design, Full-Stack Apps & AI Automation';
    document.title = fullTitle;

    const canonicalUrl = `https://madix-studio.vercel.app${path}`;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    if (description) {
      metaDesc.setAttribute('content', description);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, path]);
}