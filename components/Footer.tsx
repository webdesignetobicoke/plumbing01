import Image from "next/image";
import Link from "next/link";

const LOGO = "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/66fafa8184df2a4041d70897_AspenMountainPlumbingWebsiteLogo.png";
const WEBCLIP = "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/66fafbf36566fccd91c2c7c2_AMP-Webclip-128x128.png";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        {/* Brand col */}
        <div className="footer-col-brand">
          <div className="logo">
            <Link href="/"><Image src={LOGO} alt="Aspen Mountain Plumbing" width={180} height={46} /></Link>
          </div>
          <a href="tel:+18332697794" className="footer-phone">(833) 269-7794</a>
          <a href="https://booking.aspenmtnplumbing.com" className="btn btn-gold" style={{ fontSize: "0.7rem", padding: "0.7rem 1.25rem" }}>
            Schedule Service
          </a>
        </div>

        {/* Plumbing */}
        <div className="footer-col">
          <h4>Plumbing Services</h4>
          <ul>
            <li><Link href="/service-type/clogged-drains">Clogged Drains</Link></li>
            <li><Link href="/service-type/kitchen-plumber">Kitchen Plumber</Link></li>
            <li><Link href="/service-type/bathroom-plumber">Bathroom Plumber</Link></li>
            <li><Link href="/service-type/residential-plumber">Residential Plumber</Link></li>
          </ul>
          <h4 style={{ marginTop: "1.5rem" }}>HVAC Services</h4>
          <ul>
            <li><Link href="/service-type/home-heating">Home Heating</Link></li>
            <li><Link href="/service-type/air-conditioning">Air Conditioning</Link></li>
          </ul>
        </div>

        {/* Locations */}
        <div className="footer-col">
          <h4>Locations</h4>
          <ul>
            <li><Link href="/service-county/sweetwater-county">Sweetwater County</Link></li>
            <li><Link href="/service-county/laramie-county">Laramie County</Link></li>
            <li><Link href="/service-county/albany-county">Albany County</Link></li>
            <li><Link href="/service-county/lincoln-county">Lincoln County</Link></li>
            <li><Link href="/service-county/sublette-county">Sublette County</Link></li>
            <li><Link href="/service-county/unita-county">Unita County</Link></li>
            <li><Link href="/service-county/carbon-county">Carbon County</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/jobs">Hiring</Link></li>
            <li><Link href="/leasing-program">Leasing</Link></li>
            <li><Link href="/reviews">Reviews</Link></li>
            <li><Link href="/about-us">About Us</Link></li>
            <li><Link href="/financing">Financing</Link></li>
            <li><Link href="/franchising">Franchising</Link></li>
            <li><Link href="/gold-leaf-club">Gold Leaf Club</Link></li>
            <li><Link href="/social-media-profiles">Social Media Links</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="https://booking.aspenmtnplumbing.com">Schedule Service</a></li>
            <li><Link href="/photo-upload">Send Us A Photo</Link></li>
            <li><Link href="/contact-us">Contact Us</Link></li>
            <li><a href="https://aspenmtnplumbing.revue.us">Review Us</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Aspen Mountain Plumbing. All rights reserved.</p>
        <div className="footer-social">
          {[...Array(5)].map((_, i) => (
            <a key={i} href="#" className="footer-social-icon">
              <Image src={WEBCLIP} alt="" width={16} height={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
