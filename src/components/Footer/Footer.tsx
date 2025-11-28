import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#232F3E] text-white mt-auto">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Column 1: Shop Categories */}
          <div>
            <h3 className="text-sm font-bold mb-4 text-white">Shop by Category</h3>
            <ul className="space-y-2.5">
              <li>
                <a href="/products?category=spices" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Whole Spices
                </a>
              </li>
              <li>
                <a href="/products?category=powder" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Powder Spices
                </a>
              </li>
              <li>
                <a href="/products?category=dryfruits" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Dry Fruits & Nuts
                </a>
              </li>
              <li>
                <a href="/products?category=dates" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Premium Dates
                </a>
              </li>
              <li>
                <a href="/products?category=saffron" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Kashmiri Saffron
                </a>
              </li>
              <li>
                <a href="/products?category=shilajit" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Pure Shilajit
                </a>
              </li>
              <li>
                <a href="/products?category=pulses" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Pulses & Lentils
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Customer Service */}
          <div>
            <h3 className="text-sm font-bold mb-4 text-white">Customer Service</h3>
            <ul className="space-y-2.5">
              <li>
                <a href="/help" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="/orders" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Track Order
                </a>
              </li>
              <li>
                <a href="/returns" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Returns & Refunds
                </a>
              </li>
              <li>
                <a href="/shipping" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="/faq" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="/contact" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/bulk-orders" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Bulk Orders
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: About Shefaaf */}
          <div>
            <h3 className="text-sm font-bold mb-4 text-white">About Shefaaf</h3>
            <ul className="space-y-2.5">
              <li>
                <a href="/about" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="/quality" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Quality Assurance
                </a>
              </li>
              <li>
                <a href="/certifications" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Certifications
                </a>
              </li>
              <li>
                <a href="/careers" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="/blog" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Blog & Recipes
                </a>
              </li>
              <li>
                <a href="/press" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Press & Media
                </a>
              </li>
              <li>
                <a href="/partners" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Become a Partner
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Policy */}
          <div>
            <h3 className="text-sm font-bold mb-4 text-white">Policy</h3>
            <ul className="space-y-2.5">
              <li>
                <a href="/privacy" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="/cancellation" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Cancellation Policy
                </a>
              </li>
              <li>
                <a href="/payment" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Payment Methods
                </a>
              </li>
              <li>
                <a href="/security" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Security & Fraud
                </a>
              </li>
              <li>
                <a href="/sitemap" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Sitemap
                </a>
              </li>
              <li>
                <a href="/wholesale" className="text-[#DDD] hover:text-white text-xs transition-colors">
                  Wholesale Inquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact & Social */}
          <div>
            <h3 className="text-sm font-bold mb-4 text-white">Connect With Us</h3>
            <ul className="space-y-3 mb-5">
              <li className="flex items-start gap-2 text-[#DDD] text-xs">
                <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                <span>Frisal, Kulgam, Kashmir 192231, India</span>
              </li>
              <li className="flex items-center gap-2 text-[#DDD] text-xs">
                <Phone size={14} className="flex-shrink-0" />
                <a href="tel:+919906875411" className="hover:text-white transition-colors">
                  +91 99068 75411
                </a>
              </li>
              <li className="flex items-center gap-2 text-[#DDD] text-xs">
                <Mail size={14} className="flex-shrink-0" />
                <a href="mailto:info.shefaaffoods@gmail.com" className="hover:text-white transition-colors break-all">
                  info.shefaaffoods@gmail.com
                </a>
              </li>
            </ul>

            {/* Social Media */}
            <div>
              <p className="text-xs text-[#DDD] mb-3">Follow us on</p>
              <div className="flex gap-2.5">
                <a
                  href="https://facebook.com/shefaaf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded bg-[#3B5998] hover:bg-[#2D4373] flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="https://instagram.com/shefaaf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCB045] hover:opacity-90 flex items-center justify-center transition-opacity"
                  aria-label="Instagram"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://linkedin.com/company/shefaaf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded bg-[#0077B5] hover:bg-[#005582] flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href="https://twitter.com/shefaaf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded bg-[#1DA1F2] hover:bg-[#0C85D0] flex items-center justify-center transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#3A4553]"></div>

      {/* Bottom Bar - License & Copyright */}
      <div className="bg-[#131A22] py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#DDD]">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <span>© 2024-2025 Shefaaf. All rights reserved.</span>
              <span className="hidden md:inline text-[#999]">|</span>
              <span className="text-[#AAA]">
                FSSAI License: <span className="font-semibold text-white">11023230000076</span>
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 text-[#AAA]">
              <a href="/privacy" className="hover:text-white transition-colors">
                Privacy
              </a>
              <span>·</span>
              <a href="/terms" className="hover:text-white transition-colors">
                Terms
              </a>
              <span>·</span>
              <a href="/sitemap" className="hover:text-white transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
