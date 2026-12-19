export const BUSINESS_NAME = 'El Laundromat & Cafè';
export const PHONE = '0911 838 7795';
export const PHONE_LINK = 'tel:+2349118387795';
export const WHATSAPP = 'https://wa.me/2349118387795';
export const ADDRESS = '1st floor, RVS Mall, 3rd Avenue, Gwarinpa, Abuja 900108, Federal Capital Territory';
export const MAPS = 'https://www.google.com/maps/search/?api=1&query=El+Laundromat+%26+Caf%C3%A8%2C+4C83%2B2P+Abuja';
export const RATING = '5.0';
export const REVIEW_COUNT = 21;

export const images = {
  hero: 'https://images.pexels.com/photos/4959873/pexels-photo-4959873.jpeg?auto=compress&cs=tinysrgb&w=1200',
  wash: 'https://images.pexels.com/photos/4440574/pexels-photo-4440574.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
  dry: 'https://images.pexels.com/photos/9558253/pexels-photo-9558253.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
  iron: 'https://images.pexels.com/photos/28576619/pexels-photo-28576619.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
  bedding: 'https://images.pexels.com/photos/7691101/pexels-photo-7691101.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
  care: 'https://images.pexels.com/photos/8774511/pexels-photo-8774511.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1100',
};

export const services = [
  { id: 'wash', title: 'Laundry care', description: 'Ask our team about laundry options for your everyday clothes.', image: images.wash, alt: 'Freshly washed shirts neatly folded in a stack', tag: 'EVERYDAY GARMENTS', icon: 'wash' },
  { id: 'dry', title: 'Garment care', description: 'Get in touch to discuss the right care for your garments.', image: images.dry, alt: 'A carefully cleaned blue dress shirt on a hanger', tag: 'CARE FOR YOUR CLOTHES', icon: 'shirt' },
  { id: 'iron', title: 'Finishing touches', description: 'Contact us to ask about pressing and other finishing services.', image: images.iron, alt: 'Steam iron beside a neatly pressed stack of clothes', tag: 'ASK ABOUT AVAILABILITY', icon: 'iron' },
  { id: 'bedding', title: 'Household laundry', description: 'Ask us about laundry care for your household items.', image: images.bedding, alt: 'A stack of fresh white towels', tag: 'CARE FOR YOUR HOME', icon: 'bed' },
];

export const bookingServices = [
  { id: 'wash', title: 'Laundry care', priceLabel: 'Ask about availability', qtyUnit: 'items' },
  { id: 'dry', title: 'Garment care', priceLabel: 'Ask about availability', qtyUnit: 'items' },
  { id: 'iron', title: 'Finishing touches', priceLabel: 'Ask about availability', qtyUnit: 'items' },
  { id: 'bedding', title: 'Household laundry', priceLabel: 'Ask about availability', qtyUnit: 'items' },
] as const;

export const faqs = [
  { question: 'Where is El Laundromat & Cafè located?', answer: 'Find us on the 1st floor of RVS Mall, 3rd Avenue, Gwarinpa, Abuja 900108. Use the directions link to open the location in Google Maps.' },
  { question: 'What are your opening hours?', answer: 'The listing currently shows that we close at 9 pm. Please check the business listing or contact us to confirm today’s hours.' },
  { question: 'How much do your laundry services cost?', answer: 'Prices can vary by garment and service. Contact us directly for current prices and a quote before visiting.' },
  { question: 'Do you offer pickup and delivery?', answer: 'Our listed location is in RVS Mall. Please contact the team to check whether pickup or delivery is available for your area.' },
  { question: 'How do I ask about a service?', answer: 'Send us a WhatsApp message with the service you need and the number of items. Our team can confirm availability, current pricing, and next steps.' },
];
