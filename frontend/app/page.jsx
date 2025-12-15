/** @format */

import Navbar from "../components/common/Navbar/Navbar";
import Hero from "../components/landing/Hero/Hero";
import Statistics from "../components/landing/Statistics/Statistics";
import Analytics from "../components/landing/Analytics/Analytics";
import Benefits from "../components/landing/Benefits/Benefits";
import Testimonials from "../components/landing/Testimonials/Testimonials";
import EmergencyDial from "../components/landing/EmergencyDial/EmergencyDial";
import Footer from "../components/common/Footer/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-dark text-text-main">
      <Navbar />
      <Hero />
      <Statistics />
      <Analytics />
      <Benefits />
      <Testimonials />
      <EmergencyDial />
      <Footer />
    </div>
  );
}
