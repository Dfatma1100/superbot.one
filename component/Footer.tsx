// components/Footer.tsx
import Link from 'next/link';
import Image from 'next/image';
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
    // { name: 'E-commerce', href: '/industries/ecommerce' },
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
    { 
      name: 'LinkedIn', 
      href: 'https://www.linkedin.com/showcase/superbot/', 
      icon: <FaLinkedin size={18} />,
      color: 'hover:bg-[#0077B5]'
    },
    { 
      name: 'Twitter', 
      href: 'https://x.com/PinnacleWorks', 
      icon: <FaTwitter size={18} />,
      color: 'hover:bg-[#1DA1F2]'
    },
    { 
      name: 'Facebook', 
      href: 'https://www.facebook.com/pinnacleworks.infotech', 
      icon: <FaFacebook size={18} />,
      color: 'hover:bg-[#1877F2]'
    },
    { 
      name: 'Instagram', 
      href: 'https://www.instagram.com/superbotbypinnacleworks/', 
      icon: <FaInstagram size={18} />,
      color: 'hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500'
    },
    { 
      name: 'YouTube', 
      href: 'https://www.youtube.com/channel/UCjpm9kAK44N2S9EUUFLBvhQ/featured', 
      icon: <FaYoutube size={18} />,
      color: 'hover:bg-[#FF0000]'
    },
  ];

  return (
    <footer className="bg-gray-50 text-gray-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#568fce] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#fdcb16] rounded-full blur-3xl"></div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Company Info - Spans 2 columns */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4 group">
              <span className="text-3xl font-bold bg-gradient-to-r from-[#568fce] to-[#fdcb16] bg-clip-text text-transparent group-hover:scale-105 transition-transform inline-block">
                SuperBot
              </span>
            </Link>
            
            <p className="text-gray-600 leading-relaxed mb-6 max-w-md text-sm">
              AI-Powered voice agents that transform customer communication. 
              Available 24/7, zero infrastructure cost, enterprise-grade security.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a
                href="tel:+918645662777"
                className="flex items-center text-gray-600 hover:text-[#568fce] transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center mr-3 group-hover:bg-[#568fce] group-hover:text-white group-hover:border-[#568fce] transition-colors">
                  <FaMobile size={16} />
                </div>
                <span className="text-sm">+91-8645662777 (India)</span>
              </a>
              
              <a
                href="tel:+14157024085"
                className="flex items-center text-gray-600 hover:text-[#568fce] transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center mr-3 group-hover:bg-[#568fce] group-hover:text-white group-hover:border-[#568fce] transition-colors">
                  <FaMobile size={16} />
                </div>
                <span className="text-sm">+1-415-7024085 (USA)</span>
              </a>
              
              <a
                href="mailto:sales@superbot.one"
                className="flex items-center text-gray-600 hover:text-[#568fce] transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center mr-3 group-hover:bg-[#568fce] group-hover:text-white group-hover:border-[#568fce] transition-colors">
                  <FaEnvelope size={16} />
                </div>
                <span className="text-sm">sales@superbot.one</span>
              </a>
            </div>
            <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-[#568fce] to-[#fdcb16] bg-clip-text text-transparent">
              Connect With Us
            </h3>
            <div className="flex gap-3 flex-wrap">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-[#568fce]/50 hover:text-white hover:border-transparent`}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-[#568fce] to-[#fdcb16] bg-clip-text text-transparent">
              Products
            </h3>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-all duration-300 text-sm hover:translate-x-1 inline-block"
                  >
                    → {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Industries Section */}
           
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-[#568fce] to-[#fdcb16] bg-clip-text text-transparent">
              About Us
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-all duration-300 text-sm hover:translate-x-1 inline-block"
                  >
                    → {link.name}
                  </Link>
                </li>
              ))}
            </ul>

           
          </div>

          {/* Social Links */}
          
          <div> <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-[#568fce] to-[#fdcb16] bg-clip-text text-transparent">
               Industries
            </h3>

            
            <ul className="space-y-2.5">
              {industryLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-all duration-300 text-sm hover:translate-x-1 inline-block"
                  >
                    → {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            
            {/* Copyright & Logo */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#568fce] to-[#fdcb16] flex items-center justify-center shadow-lg">
                <img 
                  src="https://uploads.superbot.works/site-static/files/shares/iso-logo.png" 
                  alt="ISO Certified" 
                  className="w-8 h-8 filter brightness-0 invert"
                />
              </div>
              <div>
                <p className="text-gray-700 text-sm font-medium">
                  © {currentYear} SuperBot. All Rights Reserved.
                </p>
                <p className="text-gray-500 text-xs flex items-center gap-2">
                  Powered by 
                  <span className="text-gray-600 font-semibold">Pinnacle Works</span>
                </p>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-6 flex-wrap justify-center">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-gray-200 hover:border-green-500/50 transition-all duration-300 group">
                <FaShieldAlt className="text-green-500 group-hover:scale-110 transition-transform" size={16} />
                <span className="text-gray-700 text-sm font-medium">ISO Certified</span>
              </div>
              
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-gray-200 hover:border-blue-500/50 transition-all duration-300 group">
                <FaCheckCircle className="text-blue-500 group-hover:scale-110 transition-transform" size={16} />
                <span className="text-gray-700 text-sm font-medium">GDPR Compliant</span>
              </div>
              
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-gray-200 hover:border-yellow-500/50 transition-all duration-300 group">
                <FaBolt className="text-yellow-500 group-hover:scale-110 transition-transform" size={16} />
                <span className="text-gray-700 text-sm font-medium">99.9% Uptime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;