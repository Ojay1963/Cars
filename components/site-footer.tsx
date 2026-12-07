import Link from "next/link";
export function SiteFooter() {
 return <footer className="market-footer"><div className="wrap footer-grid">
  <div><h4>ABOUT OJAY MOTORS</h4><Link href="/about">About</Link></div>
  <div><h4>HELP LINKS</h4><Link href="/terms">FAQs</Link><Link href="/terms">Privacy Policy</Link></div>
  <div><h4>CONNECT WITH US</h4><Link href="/contact">Contact us</Link><a href="mailto:sales@ojaymotors.ng">sales@ojaymotors.ng</a></div>
  <div><h4>PARTNERS</h4><Link href="/sell">Sell your car</Link><Link href="/inventory">Find a dealer</Link></div>
  <div><strong className="footer-logo">Ojay Motors</strong><p>Find your next car with confidence. Explore cars from trusted dealers around the world.</p></div>
 </div><div className="footer-bottom"><div className="wrap">Copyright © 2026 Ojay Motors <span></span></div></div></footer>;
}
