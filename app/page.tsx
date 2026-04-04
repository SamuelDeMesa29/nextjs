"use client";
import ContactSection from "../components/ContactSection";
import HomeSection from "../components/HomeSection";
import Navbar from "../components/Navbar";

export default function Page() {
  return (
    <main style={{ background: "#050505", minHeight: "100vh" }}>
      <Navbar />
      <HomeSection />
      <ContactSection />
    </main>
  );
}