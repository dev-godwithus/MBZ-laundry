import { useCallback, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Experience from './components/Experience';
import Pricing from './components/Pricing';
import { FAQ, Testimonials } from './components/Community';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

type BookingState = { open: boolean; service?: string; item?: string };

export default function App() {
  const [booking, setBooking] = useState<BookingState>({ open: false });
  const openBooking = useCallback((service?: string, item?: string) => setBooking({ open: true, service, item }), []);
  const closeBooking = useCallback(() => setBooking({ open: false }), []);

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header onBook={() => openBooking()} />
    <main id="main">
      <Hero onBook={() => openBooking()} />
      <Services onBook={openBooking} />
      <Experience onBook={() => openBooking()} />
      <Pricing onBook={openBooking} />
      <Testimonials />
      <FAQ />
    </main>
    <Footer onBook={() => openBooking()} />
    {booking.open && <BookingModal service={booking.service} item={booking.item} onClose={closeBooking} />}
  </>;
}
