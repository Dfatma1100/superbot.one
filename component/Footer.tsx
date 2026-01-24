// components/Footer.tsx
import Link from 'next/link';
import { 
  FaLinkedin, 
  FaTwitter, 
  FaFacebook, 
  FaInstagram, 
  FaYoutube,
  FaMobile,
  FaEnvelope,
  FaShieldAlt,
  FaCheckCircle,
  FaBolt
} from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const productLinks = [
    { name: 'Superbot Telephonic Agent', href: '/products/telephonic-agent' },
    { name: 'Superbot Voice Assistant (Web)', href: '/products/voice-web' },
    { name: 'Superbot Chatbot', href: '/products/chatbot' },
  ];

  const industryLinks = [
    { name: 'BFSI', href: '/industries/bfsi' },
    { name: 'Education', href: '/industries/education' },
    { name: 'Healthcare', href: '/industries/healthcare' },
  ];

  const companyLinks = [
    { name: 'Overview', href: '/about' },
    { name: 'Awards and Recognition', href: '/awards-recognition' },
    { name: 'Newsroom', href: '/in-media' },
    { name: 'Careers', href: '/careers' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'GDPR Compliance', href: '/gdpr' },
    { name: 'Security', href: '/security' },
  ];

  const socialLinks = [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/showcase/superbot/', icon: FaLinkedin, color: '#0077B5' },
    { name: 'Twitter', href: 'https://x.com/PinnacleWorks', icon: FaTwitter, color: '#1DA1F2' },
    { name: 'Facebook', href: 'https://www.facebook.com/pinnacleworks.infotech', icon: FaFacebook, color: '#1877F2' },
    { name: 'Instagram', href: 'https://www.instagram.com/superbotbypinnacleworks/', icon: FaInstagram, color: '#E4405F' },
    { name: 'YouTube', href: 'https://www.youtube.com/channel/UCjpm9kAK44N2S9EUUFLBvhQ/featured', icon: FaYoutube, color: '#FF0000' },
  ];

  return (
    <>
      {/* CTA Section Above Footer */}
      
 
      {/* Footer */}
      <footer className="bg-[#f4f8fc] text-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            
            <div className="lg:col-span-1">
              <Link href="/" className="inline-block mb-6 group">
                <span className="text-2xl font-bold text-gray-900 group-hover:text-[#4591ce] transition-colors duration-300">SuperBot</span>
              </Link>
              
              <div className="flex gap-3 mt-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-md bg-white hover:scale-110 hover:shadow-lg transition-all duration-300" style={{ color: social.color }} aria-label={social.name}>
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-[#4591ce] font-semibold text-base mb-4">Products</h3>
              <ul className="space-y-2.5">
                {productLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray-700 hover:text-[#4591ce] text-sm transition-all duration-300 inline-block hover:translate-x-1">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[#4591ce] font-semibold text-base mb-4">Industries</h3>
              <ul className="space-y-2.5">
                {industryLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray-700 hover:text-[#4591ce] text-sm transition-all duration-300 inline-block hover:translate-x-1">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[#4591ce] font-semibold text-base mb-4">About Us</h3>
              <ul className="space-y-2.5">
                {companyLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray-700 hover:text-[#4591ce] text-sm transition-all duration-300 inline-block hover:translate-x-1">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[#4591ce] font-semibold text-base mb-4">Contact Us</h3>
              <div className="space-y-3">
                <a href="tel:+918645662777" className="flex items-center text-gray-700 hover:text-[#4591ce] text-sm transition-all duration-300 group">
                  <FaMobile className="mr-2 text-[#4591ce] group-hover:scale-110 transition-transform duration-300" size={14} />
                  <span className="group-hover:translate-x-1 transition-transform duration-300">+91-8645662777 (India)</span>
                </a>
                <a href="tel:+14157024085" className="flex items-center text-gray-700 hover:text-[#4591ce] text-sm transition-all duration-300 group">
                  <FaMobile className="mr-2 text-[#4591ce] group-hover:scale-110 transition-transform duration-300" size={14} />
                  <span className="group-hover:translate-x-1 transition-transform duration-300">+1-415-7024085 (USA)</span>
                </a>
                <a href="mailto:sales@superbot.one" className="flex items-center text-gray-700 hover:text-[#4591ce] text-sm transition-all duration-300 group">
                  <FaEnvelope className="mr-2 text-[#4591ce] group-hover:scale-110 transition-transform duration-300" size={14} />
                  <span className="group-hover:translate-x-1 transition-transform duration-300">sales@superbot.one</span>
                </a>
              </div>

             
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-gray-300">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex flex-wrap gap-6 text-sm text-gray-700">
                {legalLinks.map((link) => (
                  <Link key={link.name} href={link.href} className="hover:text-[#4591ce] transition-all duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#4591ce] after:transition-all after:duration-300 hover:after:w-full">
                    {link.name}
                  </Link>
                ))}
              </div>
              <p className="text-sm text-gray-600">
                © {currentYear} SuperBot by Pinnacle Works. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;