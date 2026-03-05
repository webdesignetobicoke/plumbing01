import ServicePage from "@/components/ServicePage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Furnace Repair | Crystal Drain & Plumbing Wyoming",
  description: "Furnace not heating? Crystal Drain & Plumbing provides fast furnace repair services across Wyoming. Our certified technicians work on all major furnace brands and models.",
};

export default function Page() {
  return (
    <ServicePage
      title="Furnace Repair"
      heroImg="https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc601b8280398b5c21ca58_LikN3wctQ46akbJ511RBPSLeH2_KshqCDgI3FK_fFqM.jpeg"
      parentCategory={{ label: "Home Heating", href: "/service-type/home-heating" }}
      tagline="Furnace not heating? Crystal Drain & Plumbing provides fast furnace repair services across Wyoming. Our certified technicians work on all major furnace brands and models."
      sections={[
        {
          heading: "Signs Your Furnace Needs Repair",
          items: ["Furnace blowing cold air", "Furnace turns on and off repeatedly (short cycling)", "Unusual noises — banging, squealing, or rattling", "Yellow or flickering pilot light (should be blue)", "Increased heating bills without explanation", "Carbon monoxide detector alarms — leave immediately and call us"],
        },
        {
          heading: "Common Furnace Repairs We Perform",
          items: ["Ignitor replacement (most common furnace repair)", "Flame sensor cleaning or replacement", "Heat exchanger inspection (critical safety check)", "Blower motor repair or replacement", "Gas valve replacement", "Control board diagnosis and replacement", "Thermocouple replacement", "Filter replacement and airflow restoration"],
        },
        {
          heading: "Safety First",
          paragraphs: ["A cracked heat exchanger can allow carbon monoxide — an odorless, colorless gas — to enter your home's air supply. Crystal Drain & Plumbing includes a heat exchanger inspection on every furnace service call. If we find a crack, we'll advise you immediately. *HVAC services not available in Albany County & Laramie County."],
        }
      ]}
      faqs={[
        { q: "Why is my furnace blowing cold air?", a: "The most common causes are an overheated furnace (check your filter — a clogged filter is the #1 cause), a faulty ignitor or flame sensor that's not proving ignition, a malfunctioning gas valve, or a tripped high-limit switch. Our technicians can diagnose and fix the cause on the same visit." },
        { q: "How often should I change my furnace filter?", a: "In Toronto's dusty environment, we recommend checking your filter monthly and replacing 1-inch filters every 1-3 months. Thicker 4-inch media filters can last 6-12 months. A dirty filter is the number one cause of furnace service calls." },
      ]}
    />
  );
}
