import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Aspen Mountain Plumbing Wyoming",
  description: "Contact Aspen Mountain Plumbing for all your plumbing and HVAC needs in Wyoming. Call (833) 269-7794 or schedule service online.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Aspen Mountain Plumbing</span>
          <h1>Contact Us</h1>
          <p>Ready to schedule service or have a question? We&apos;re here to help Wyoming homeowners with all their plumbing and HVAC needs.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact info */}
            <div>
              <span className="eyebrow">Get In Touch</span>
              <h2>We&apos;re Here to Help</h2>
              <p style={{ color: "var(--text-mid)", marginBottom: "2.5rem" }}>
                Whether you&apos;re facing a plumbing emergency or looking to schedule routine maintenance, our team is ready to assist. Contact us today to experience the Gold Leaf standard of service.
              </p>

              <div className="contact-info-item">
                <div className="contact-info-icon">📞</div>
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+18332697794">(833) 269-7794</a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">📅</div>
                <div>
                  <h4>Schedule Service</h4>
                  <a href="https://booking.aspenmtnplumbing.com" target="_blank" rel="noopener noreferrer">
                    Book Online at booking.aspenmtnplumbing.com
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">📍</div>
                <div>
                  <h4>Main Office</h4>
                  <p>1219 Elk St, Rock Springs, WY 82901</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">⏰</div>
                <div>
                  <h4>Business Hours</h4>
                  <p>Mon–Fri: 8:00 AM – 5:00 PM</p>
                  <p>24/7 Online Booking Available</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">⭐</div>
                <div>
                  <h4>Write a Review</h4>
                  <a href="https://aspenmtnplumbing.revue.us" target="_blank" rel="noopener noreferrer">
                    Leave us a review
                  </a>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="contact-form">
              <h3>Send Us a Message</h3>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="Your full name" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="your@email.com" />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" placeholder="(307) 000-0000" />
                </div>
              </div>
              <div className="form-group">
                <label>Service Needed</label>
                <select>
                  <option value="">Select a service...</option>
                  <option>Clogged Drain</option>
                  <option>Water Heater</option>
                  <option>Bathroom Plumbing</option>
                  <option>Kitchen Plumbing</option>
                  <option>Home Heating (HVAC)</option>
                  <option>Air Conditioning (HVAC)</option>
                  <option>General Inspection</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Your City</label>
                <input type="text" placeholder="Rock Springs, Green River, Cheyenne..." />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea placeholder="Describe your plumbing issue or question..." />
              </div>
              <button className="btn btn-gold" style={{ width: "100%", justifyContent: "center" }}>
                Send Message
              </button>
              <p style={{ fontSize: "0.75rem", color: "var(--text-light)", marginTop: "1rem", textAlign: "center" }}>
                Thank you! Your submission has been received! — We&apos;ll be in touch shortly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GoldLeafCTA />
      <Footer />
    </>
  );
}
