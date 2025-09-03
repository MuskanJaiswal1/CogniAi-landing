import PriceCard from "@/components/ui/custom-ui/PriceCard";

export default function PricingSection() {
  return (
    <section id="pricing" className="px-4 py-16 text-center bg-gradient-to-b from-gray-950 via-gray-900 to-black">
      <h5 className="text-sm font-semibold text-purple-400 uppercase">
        Pricng Plan
      </h5>
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4">
        Flexible Plans for Every Need and{" "}
        <span className="text-purple-400">Budget</span>
      </h1>
      <p className="text-gray-400 text-base sm:text-lg mt-4">
        Choose the perfect plan to scale, save, and maximize value.
      </p>

      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col items-center gap-8 lg:grid lg:grid-cols-3 lg:items-start lg:gap-10">
        <PriceCard
          plan="Free Plan"
          description="Basic task management & AI suggestions"
          price="Free"
          features={[
            "1 Landing Page Design",
            "2 Revisions",
            "Mobile & Desktop Responsive",
            "AI-Powered Content Suggestions",
            "Basic SEO Optimization",
            "Email Support",
          ]}
        />
        <PriceCard
          plan="Pro Plan"
          description="Advanced AI features, integrations, and collaboration tools."
          price="$1200"
          features={[
            "1 Landing Page Design",
            "2 Revisions",
            "Mobile & Desktop Responsive",
            "AI-Powered Content Suggestions",
            "Basic SEO Optimization",
            "Email Support",
          ]}
          tickColor="text-green-400"
        />
        <PriceCard
          plan="Enterprise Plan"
          description="All Pro features plus dedicated support and custom solutions."
          price="$3600"
          features={[
            "1 Landing Page Design",
            "2 Revisions",
            "Mobile & Desktop Responsive",
            "AI-Powered Content Suggestions",
            "Basic SEO Optimization",
            "Email Support",
          ]}
          tickColor="text-green-400"
        />
      </div>
    </section>
  );
}
