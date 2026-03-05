import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customer Reviews & Testimonials | Aspen Mountain Plumbing Wyoming",
  description: "See what Wyoming homeowners are saying about Aspen Mountain Plumbing. Read real Google reviews from Rock Springs, Green River, and Cheyenne customers.",
};

const reviews = [
        {
          name: "Cindy Keen Reynders",
          location: "Cheyenne, WY",
          text: "Excellent as always!",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/6720367d7d3c7020d9aaae60_ON0FVB_IwCw0HsmSqYBP5TSX2jW-1iao3ZqtynQoVx8.png",
        },
        {
          name: "David Rosette",
          location: "Rock Springs, WY",
          text: "Great service, fast response. Professional job done right. Can't be more happy with the company.",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672038316c07a128cef7f052_ii2YPwPEx-cX38BxVu_YjNQE3lXjX4-H6RS1UoLZb_Q.png",
        },
        {
          name: "Charles Emery",
          location: "Rock Springs, WY",
          text: "Great company! Professional and experienced. Customer service was outstanding and they are accountable.",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/6720381187c90d0824136f48_-34hhR79a8IijNHat58VMxp5nCfr0Ef1snmofKJNBNI.png",
        },
        {
          name: "H.S. Daniels",
          location: "Cheyenne, WY",
          text: "Friendly, knowledgeable, and up front with pricing -- everything you'd hope for. I will be using them again.",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672036e6126476e4b0d3c883_6XYsCUxwGh_DviLpp5JGTOmw1mRwJnnCq70V-L6dyTo.png",
        },
        {
          name: "Ashley Merrell",
          location: "Rock Springs, WY",
          text: "Kalvin and Jake were absolutely amazing! After a bad experience with another plumbing company, they showed up within half an hour of us calling them! Very knowledgeable and wonderful!",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672037c39d20ea48e12c499f_g3NGT51qgiovAV5LrihVTlFR2zlVjMqLInMTRtrNcYA.png",
        },
        {
          name: "Trafalgar Law",
          location: "Green River, WY",
          text: "If you can get their technician Tre, then it's worth it. Showed up early and did a professional install on some piping under my kitchen sink. Awesome guy and took the time to explain everything.",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/67203647953afea7c2273cc3_ThPsymC1chz29GSiL5Bgnr-SdtqFN1Ff2dXxG8wYPQ0.png",
        },
        {
          name: "joe eskelson",
          location: "Rock Springs, WY",
          text: "Very professional. Calvin Brown did an amazing job putting our water softener system in and RO system. Will recommend to anyone with plumbing needs. A+ service.",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672038196c795aa59bf0761c_MlTy5tq6KekJDTU2gPPH4ij9ui9cwhADJiF8NjRvNtM.png",
        },
        {
          name: "Tasha Mowrey",
          location: "Cheyenne, WY",
          text: "Very good experience. Didn't push services I didn't need. Will use again if needed.",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672036966c795aa59beea29e_Mp66dplYgcanJsnXOIFMzdCTIz-dprOr1MtyjOleXME.png",
        },
        {
          name: "Caleb Hill",
          location: "Cheyenne, WY",
          text: "I called many plumbing companies in Laramie, WY and Aspen Mountain Plumbing was the only one willing to fix my issue same-day. Travis was incredibly nice and transparent throughout the whole process.",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672036a187c90d082411c353_bvc3GNc4dAPXQeltfMweTcEareZIwq-b4QkMz3oSQFo.png",
        },
        {
          name: "Tyler Burdette",
          location: "Green River, WY",
          text: "Logan did a great job for my home today. Was clean and professional. I would recommend him to come to anyone's home or business. Thanks again.",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672035c60025878189368203_iuvm3Qy8UQF2nNSec7rpFRQ1pMKo-OLyMMI4eHLoejA.png",
        },
        {
          name: "Marilyn Snyder",
          location: "Green River, WY",
          text: "Jake and Logan came to work on my sewer line and did a fantastic job. I am very pleased with the work and kindness they showed. I will definitely have them back.",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672035eb6c795aa59bedd64d_HQb297NrdxzXS-oOPeLV_31vI7qMHzDNRh-24mV5BPs.png",
        },
        {
          name: "Kyle Perry",
          location: "Cheyenne, WY",
          text: "Travis was great. He was very knowledgeable, courteous, and concerned about our issue. Showed up early and got the job done quickly. Even cleaned up after the job which is a rarity.",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/6720377418fbbd9e7509014f_HJYdNK_L7ISa4Al60pg-FKE9vH77bZW-rFzp8VQJouQ.png",
        },
        {
          name: "Nate Purvis",
          location: "Rock Springs, WY",
          text: "Aspen is great to work with. Fast, reliable, fair and very professional. Calvin is thorough and does a great job communicating his troubleshooting. I highly recommend using Aspen Mountain Plumbing.",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672037aa3665a41c05287ed5_KfnEFpXXlMLrQhlDQ73-EG6MPKnDkxCwDBPaVPgAmG0.png",
        },
        {
          name: "Joshua Monagle",
          location: "Green River, WY",
          text: "Jake Reed was our tech and was one of the best plumbers I've ever dealt with. He was friendly, knowledgeable and direct. Will be a customer for life.",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672035cc4909bf731b1edd8d_mYxPXUmtf4v9W3n7OL89bmNA2q-1fe4gg099MSgBXL4.png",
        },
        {
          name: "Fely Cotera",
          location: "Cheyenne, WY",
          text: "Highly recommend Aspen Mountain Plumbing in Cheyenne. Our technician Mr. Travis James was friendly, professional, and very knowledgeable. Will be calling Aspen Mountain if we need future plumbing work.",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672036bf63ef5ecc9963b7c0_34qRMVRDYZYzNbppbXFGqIMa1suCtIIZOuV9ax1g_Xg.png",
        },
        {
          name: "Shaundra Britton",
          location: "Green River, WY",
          text: "Our first experience with Aspen Mountain Plumbing has been incredible. We had a main water line leak. The office staff was extremely professional and efficient. Jake Reed was outstanding.",
          stars: 5,
          img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672035d6a9b80ee41d33b732_9KJzWoXEepZj7bnLiXjj87u0ohKztxPoiJTepumNH38.png",
        },
];

const locations = ["All", "Rock Springs, WY", "Green River, WY", "Cheyenne, WY"];

export default function ReviewsPage() {
  return (
    <>
      <Navbar />
      <section style={{ background: "var(--forest)", padding: "3rem 2rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", textAlign: "center" }}>
          <p style={{ color: "var(--gold)", fontSize: "0.7rem", fontWeight: 900, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Aspen Mountain Plumbing</p>
          <h1 style={{ color: "#fff", fontSize: "clamp(2rem,4vw,3rem)", marginBottom: "1rem" }}>Our Reviews</h1>
          <p style={{ color: "rgba(255,255,255,0.75)", maxWidth: 600, margin: "0 auto" }}>
            Toggle between our different Google Business Profile locations to see what homeowners near you are saying about Aspen Mountain Plumbing.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "2.5rem" }}>
            {locations.map(loc => (
              <span key={loc} style={{ padding: "0.4rem 1.25rem", border: "1px solid var(--forest)", fontSize: "0.8rem", fontWeight: 700, color: "var(--forest)", borderRadius: "2px", cursor: "pointer" }}>{loc}</span>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {reviews.map((r, i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid #e8e8e8", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                  <Image src={r.img} alt={r.name} width={40} height={40} style={{ borderRadius: "50%", objectFit: "cover" }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.875rem", color: "var(--forest)" }}>{r.name}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-mid)" }}>{r.location}</div>
                  </div>
                  <span style={{ marginLeft: "auto", fontSize: "0.7rem", color: "#4285F4", fontWeight: 700 }}>Google</span>
                </div>
                <div style={{ color: "var(--gold)", fontSize: "0.9rem", marginBottom: "0.5rem" }}>★★★★★</div>
                <p style={{ fontSize: "0.85rem", color: "var(--text-mid)", lineHeight: 1.7, margin: 0 }}>{r.text}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <a href="https://aspenmtnplumbing.revue.us" className="btn btn-forest" target="_blank" rel="noopener noreferrer">Write a Review</a>
          </div>
        </div>
      </section>

      <GoldLeafCTA />
      <Footer />
    </>
  );
}
