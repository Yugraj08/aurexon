import { useEffect } from 'react';
import { getFaqs, getOffices } from '@/cms/repository';

export function JsonLdSchema() {
  useEffect(() => {
    const faqs = getFaqs();
    const offices = getOffices();

    const schemaGraph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': 'https://aurexontech.com/#organization',
          name: 'Aurexon Technologies',
          description:
            'Revenue & Operations Engineering platform unifying Paid Acquisition, Custom Web Engineering, and ERP Automation.',
          url: 'https://aurexontech.com',
          logo: 'https://aurexontech.com/favicon.svg',
          areaServed: offices.map((office) => office.country),
          location: offices.map((office) => ({
            '@type': 'Place',
            name: `${office.city}, ${office.country}`,
          })),
        },
        {
          '@type': 'FAQPage',
          '@id': 'https://aurexontech.com/#faq',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `${faq.answer} ${faq.details.join(' ')}`,
            },
          })),
        },
      ],
    };

    const existingScript = document.getElementById('aurexon-jsonld');
    if (existingScript) {
      existingScript.textContent = JSON.stringify(schemaGraph);
    } else {
      const script = document.createElement('script');
      script.id = 'aurexon-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schemaGraph);
      document.head.appendChild(script);
    }
  }, []);

  return null;
}
