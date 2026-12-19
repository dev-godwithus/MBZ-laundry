export const PHONE = '0816 001 4156';
export const PHONE_LINK = 'tel:+2348160014156';
export const WHATSAPP = 'https://wa.me/2348160014156';
export const EMAIL = 'info@mbzlaundry.com';
export const EMAIL_LINK = `mailto:${EMAIL}`;
export const INSTAGRAM_HANDLE = '@mbz_laundry';
export const INSTAGRAM_URL = 'https://www.instagram.com/mbz_laundry';
export const ADDRESS = 'Suite 105, The Ruby Center, Aminu Kano Crescent, Wuse 2, Abuja 904101';
export const MAPS = 'https://www.google.com/maps/search/?api=1&query=MBZ+Laundry+and+Dry+Cleaning+The+Ruby+Centre+Abuja';

export const images = {
  hero: 'https://images.pexels.com/photos/4959873/pexels-photo-4959873.jpeg?auto=compress&cs=tinysrgb&w=1200',
  wash: 'https://images.pexels.com/photos/4440574/pexels-photo-4440574.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
  dry: 'https://images.pexels.com/photos/9558253/pexels-photo-9558253.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
  iron: 'https://images.pexels.com/photos/28576619/pexels-photo-28576619.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
  bedding: 'https://images.pexels.com/photos/7691101/pexels-photo-7691101.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
  care: 'https://images.pexels.com/photos/8774511/pexels-photo-8774511.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1100',
};

export const services = [
  { id: 'wash', title: 'Wash, dry & fold', description: 'Everyday favourites, freshly washed and perfectly folded. Ready for whatever’s next.', image: images.wash, alt: 'Freshly washed shirts neatly folded in a stack', price: '₦500', unit: '/ item', tag: 'YOUR EVERYDAY ESSENTIAL', icon: 'wash' },
  { id: 'dry', title: 'Dry cleaning', description: 'A little extra care for your suits, native wear, bridal pieces and the clothes you love most.', image: images.dry, alt: 'A carefully cleaned blue dress shirt on a hanger', price: '₦3,000', unit: '/ suit', tag: 'EXPERT FABRIC CARE', icon: 'shirt' },
  { id: 'iron', title: 'Ironing & pressing', description: 'Crisp collars. Smooth finishes. A polished look without lifting an iron.', image: images.iron, alt: 'Steam iron beside a neatly pressed stack of clothes', price: '₦1,000', unit: '/ shirt', tag: 'THE FINISHING TOUCH', icon: 'iron' },
  { id: 'bedding', title: 'Household items', description: 'Fresh sheets, fluffy towels, robes and duvets. Bring that clean-home feeling back.', image: images.bedding, alt: 'A stack of fresh white towels', price: '₦700', unit: '/ towel', tag: 'FRESHNESS FOR YOUR HOME', icon: 'bed' },
];

export const bookingServices = [
  { id: 'wash', title: 'Wash, dry & fold', priceLabel: 'from ₦500 / item', from: 500, qtyUnit: 'items' },
  { id: 'dry', title: 'Dry cleaning', priceLabel: 'from ₦3,000 / suit', from: 3000, qtyUnit: 'suits' },
  { id: 'iron', title: 'Ironing & pressing', priceLabel: '₦1,000 / shirt', from: 1000, qtyUnit: 'shirts' },
  { id: 'bedding', title: 'Household & bedding', priceLabel: 'from ₦700 / towel', from: 700, qtyUnit: 'towels' },
  { id: 'package', title: 'Weekly / monthly package', priceLabel: 'from ₦7,500 / plan', from: 7500, qtyUnit: 'plans' },
] as const;

export const weeklyPlans = [
  { name: 'Basic', pieces: '10 pieces', amount: 7500, detail: 'A simple weekly refresh for everyday wear.' },
  { name: 'Standard', pieces: '15 pieces', amount: 11240, detail: 'A little more room for the week’s wardrobe.' },
  { name: 'Premium', pieces: '20 pieces + 1 large towel', amount: 15300, detail: 'For busy homes that need extra capacity.' },
  { name: 'Elite', pieces: '30 pieces + 1 large towel', amount: 22950, detail: 'Our largest weekly plan for family laundry.' },
];

export const monthlyPlans = [
  { name: 'Single', pieces: '25 pieces', amount: 7500, detail: 'A straightforward four-week laundry plan.' },
  { name: 'Professional', pieces: '35 pieces + 2 household items', amount: 11240, detail: 'Great for workweeks, uniforms and extras.' },
  { name: 'Family', pieces: '20 pieces + 1 large towel', amount: 15300, detail: 'A balanced monthly plan for family essentials.' },
  { name: 'Business', pieces: '30 pieces + 1 large towel', amount: 22950, detail: 'More capacity for a full month of laundry.' },
];

export const priceCategories = [
  {
    id: 'english', label: 'English wears', bookingService: 'dry', items: [
      { name: 'All suit types', price: 3000 },
      { name: 'Blazer', price: 2000 },
      { name: 'Pants / trousers', price: 1000 },
      { name: 'Shirt', price: 1000 },
      { name: 'Blouse', price: 1000 },
      { name: 'Corset', price: 800 },
      { name: 'Short gown', price: 1000 },
      { name: 'Work gown', price: 1200 },
      { name: 'Long gown', price: 1500 },
      { name: 'Short skirt', price: 1000 },
      { name: 'Long skirt', price: 1200 },
    ],
  },
  {
    id: 'casual', label: 'Casual wears', bookingService: 'wash', items: [
      { name: 'Polo & T-shirt', price: 1000 },
      { name: 'Sleeveless shirt', price: 800 },
      { name: 'Crop top', price: 800 },
      { name: 'Play suit', price: 1200 },
      { name: 'Track suit', price: 1500 },
      { name: 'Joggers', price: 1000 },
      { name: 'Leggings', price: 800 },
      { name: 'Shorts', price: 800 },
      { name: 'Scarf', price: 500 },
    ],
  },
  {
    id: 'religious', label: 'Religious wears', bookingService: 'dry', items: [
      { name: 'Jalabiya', price: 1500 },
      { name: 'Abaya', price: 1500 },
      { name: 'Stoned Abaya', price: 2500 },
      { name: 'Small Hijab', price: 1000 },
      { name: 'Big Hijab', price: 1500 },
    ],
  },
  {
    id: 'traditional', label: 'Traditional wears', bookingService: 'dry', items: [
      { name: '2 Pcs Native', price: 1500 },
      { name: '3 Pcs Agbada', price: 3000 },
      { name: 'Agbada only', price: 1500 },
      { name: '2 Pcs George', price: 6000 },
      { name: '1 Pc Wrapper', price: 1000 },
      { name: 'All Aso Oke', price: 2500 },
      { name: 'BouBou Ankara', price: 1500 },
      { name: 'BouBou Lace', price: 2000 },
      { name: 'Stoned Lace', price: 2500 },
      { name: 'Kimono', price: 1000 },
      { name: 'Gele', price: 800 },
    ],
  },
  {
    id: 'jean-leather', label: 'Jean & leather', bookingService: 'dry', items: [
      { name: 'Dungarees', price: 1500 },
      { name: 'Jean jacket', price: 1200 },
      { name: 'Jean trouser', price: 1000 },
      { name: 'Leather jacket', price: 3500 },
      { name: 'Winter jacket', price: 4000 },
    ],
  },
  {
    id: 'bridal', label: 'Bridal wears', bookingService: 'dry', items: [
      { name: 'Wedding dress', price: 5000 },
      { name: 'Wedding gown', price: 17000 },
      { name: 'Tux', price: 10000 },
    ],
  },
  {
    id: 'household', label: 'Household items', bookingService: 'bedding', items: [
      { name: 'Small bathrobe', price: 1500 },
      { name: 'Big bathrobe', price: 1700 },
      { name: 'Laboratory coat', price: 1200 },
      { name: 'Laboratory up & down', price: 1500 },
      { name: 'Face towel', price: 700 },
      { name: 'Small towel', price: 800 },
      { name: 'Medium towel', price: 1200 },
      { name: 'Large towel', price: 1500 },
      { name: 'Scrubs', price: 1500 },
      { name: '1 Pc throw pillowcase', price: 1000 },
      { name: '1 Pc throw pillow', price: 1500 },
      { name: '2 Pcs normal-sized pillowcase', price: 500 },
      { name: '1 Pc normal-sized pillow', price: 2000 },
      { name: 'Curtain (per yard)', price: 1500 },
      { name: 'Bedsheet only', price: 1200 },
      { name: 'Bedsheet & 2 pillowcases', price: 1500 },
      { name: 'Bedsheet & 4 pillowcases', price: 1700 },
      { name: 'Duvet', price: 3000 },
      { name: 'Double duvet', price: 4000 },
      { name: 'Duvet covers', price: 1800 },
    ],
  },
  {
    id: 'shoes-others', label: 'Shoes & others', bookingService: 'wash', items: [
      { name: 'Sneakers', price: 2000 },
      { name: 'Crocs', price: 1500 },
      { name: 'Cardigan', price: 1200 },
      { name: 'Neck tie', price: 500 },
      { name: 'Socks', price: 500 },
      { name: 'Cap', price: 700 },
      { name: 'Arewa cap', price: 3000 },
      { name: 'Handkerchief', price: 300 },
    ],
  },
];

export const testimonials = [
  { name: 'Amina O.', area: 'Wuse 2', initials: 'AO', color: 'lavender', quote: 'My clothes come back so neatly folded, I almost don’t want to wear them. The convenience is a game-changer for my busy week.', service: 'Wash, dry & fold', avatar: 'https://i.pravatar.cc/100?img=47' },
  { name: 'David E.', area: 'Maitama', initials: 'DE', color: 'peach', quote: 'Finally, a laundry service that treats my work shirts with care. Crisp, fresh, and ready for the next meeting. Just what I needed.', service: 'Ironing & pressing', avatar: 'https://i.pravatar.cc/100?img=12' },
  { name: 'Chioma A.', area: 'Garki', initials: 'CA', color: 'mint', quote: 'I trusted them with my favourite native wear and it came back looking beautiful. It’s the attention to detail that makes the difference.', service: 'Dry cleaning', avatar: 'https://i.pravatar.cc/100?img=44' },
  { name: 'Tunde B.', area: 'Wuse 2', initials: 'TB', color: 'blue', quote: 'The weekly package makes laundry planning so much easier. I know exactly what I’m paying for and my clothes are ready for the week.', service: 'Weekly package', avatar: 'https://i.pravatar.cc/100?img=13' },
  { name: 'Fatima M.', area: 'Asokoro', initials: 'FM', color: 'peach', quote: 'There’s nothing quite like freshly cleaned bedding. Everything feels soft, smells wonderful, and arrives neatly packed.', service: 'Household items', avatar: 'https://i.pravatar.cc/100?img=49' },
  { name: 'Emeka N.', area: 'Central Area', initials: 'EN', color: 'lavender', quote: 'Clear prices, thoughtful care, and a really easy booking process. Exactly what a busy professional needs.', service: 'Wash, dry & fold', avatar: 'https://i.pravatar.cc/100?img=11' },
];

export const faqs = [
  { question: 'Do you offer pickup and delivery in Abuja?', answer: 'We can help arrange doorstep pickup and delivery around Abuja. Share your location with our team on WhatsApp and we’ll confirm coverage, timing, and any delivery fee before you book.' },
  { question: 'How long does laundry take?', answer: 'Turnaround depends on the service, fabric and number of items. Our team will confirm the expected completion time when your order is received. Weekly plans are valid for 7 days, while monthly plans are valid for 4 weeks.' },
  { question: 'How much will my laundry cost?', answer: 'Our brochure includes exact prices across English, casual, religious, traditional, jean/leather, bridal and household items. Examples include shirts at ₦1,000, all suit types at ₦3,000, 3-piece Agbada at ₦3,000, duvets at ₦3,000 and sneakers at ₦2,000. Weekly and monthly packages start at ₦7,500. Terms and conditions apply.' },
  { question: 'What is the difference between weekly and monthly plans?', answer: 'Weekly plans have 7-day validity and include Basic (10 pieces for ₦7,500), Standard (15 pieces for ₦11,240), Premium (20 pieces plus 1 large towel for ₦15,300) and Elite (30 pieces plus 1 large towel for ₦22,950). Monthly plans have 4-week validity: Single (25 pieces), Professional (35 pieces plus 2 household items), Family (20 pieces plus 1 large towel) and Business (30 pieces plus 1 large towel).' },
  { question: 'Can you clean delicate fabrics and native wear?', answer: 'Absolutely. We assess each garment’s fabric and care label before choosing the right cleaning method. The price list covers Jalabiya, Abaya, Aso Oke, George, lace, bridal wear, leather and more. Please mention embroidery or embellishments when booking.' },
  { question: 'How do I book a pickup?', answer: 'Click “Schedule a pickup”, choose a service or package, and share your preferred date and contact details. We’ll prepare a WhatsApp message for you to send to our team. Your booking is confirmed when MBZ replies with availability and the final details.' },
  { question: 'Where are you located and how can I contact you?', answer: 'Find us at Suite 105, The Ruby Center, Aminu Kano Crescent, Wuse 2, Abuja 904101. Call 0816 001 4156, email info@mbzlaundry.com or message @mbz_laundry. We close at 7 pm; please call for today’s opening hours.' },
];
