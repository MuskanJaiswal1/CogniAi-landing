import Hero from "@/components/sections/Hero"
import HowItWorks from "@/components/sections/HowItWorks"
import FeaturesSection from "@/components/sections/FeaturesSection"
import IntegrationSection from "@/components/sections/Integration"
import PricingSection from "@/components/sections/Pricing"
import TestimonialSection from "@/components/sections/Testimonial"
import FaqSection from "@/components/sections/Faq"
import Footer from "@/components/sections/Footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <HowItWorks />
      <FeaturesSection />
      <IntegrationSection />
      <TestimonialSection />
      <PricingSection />
      <FaqSection />
      <Footer />
    </main>
  )
}