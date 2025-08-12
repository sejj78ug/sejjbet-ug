import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaTelegram,
  FaPhone,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa";
import { SiTiktok } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-black bg-opacity-80 text-lightGray text-sm py-6 px-6 mt-8 border-t border-pawaGreen">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-6">
        {/* Left Section */}
        <div className="flex-1 text-center md:text-left space-y-2">
          <p>© {new Date().getFullYear()} SejjBet Ug. All rights reserved.</p>

          {/* Phone */}
          <p className="flex items-center justify-center md:justify-start gap-2">
            <FaPhone className="text-green-500" />
            <a href="tel:0706669148" className="hover:text-white">0706669148</a>
          </p>

          {/* Email */}
          <p className="flex items-center justify-center md:justify-start gap-2">
            <FaEnvelope className="text-red-500" />
            <a
              href="mailto:sejj78@gmail.com"
              className="hover:text-white"
            >
              sejj78@gmail.com
            </a>
          </p>

          {/* Location */}
          <p className="flex items-center justify-center md:justify-start gap-2">
            <FaMapMarkerAlt className="text-red-500" />
            Entebbe - Uganda
          </p>
        </div>

        {/* Right Section */}
        <div className="flex flex-col items-center md:items-end gap-3">
          {/* Footer Links */}
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Responsible Gambling</a>
          </div>

          {/* Social Media Icons */}
          <div className="flex gap-4 mt-2">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook">
              <FaFacebook size={22} className="text-[#1877F2] hover:opacity-80" />
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter/X">
              <FaTwitter size={22} className="text-[#1DA1F2] hover:opacity-80" />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram">
              <FaInstagram size={22} className="text-[#E1306C] hover:opacity-80" />
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn">
              <FaLinkedin size={22} className="text-[#0077B5] hover:opacity-80" />
            </a>
            <a href="https://wa.me/256706669148" target="_blank" rel="noopener noreferrer" title="WhatsApp">
              <FaWhatsapp size={22} className="text-[#25D366] hover:opacity-80" />
            </a>
            <a href="https://t.me/sejjug" target="_blank" rel="noopener noreferrer" title="Telegram">
              <FaTelegram size={22} className="text-[#0088cc] hover:opacity-80" />
            </a>
            <a href="https://www.tiktok.com/@sejj78ug" target="_blank" rel="noopener noreferrer" title="TikTok">
              <SiTiktok size={22} className="text-white hover:opacity-80" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
