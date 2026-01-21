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
    { name: 'Features', href: '/features' },
    { name: 'Solutions', href: '/solutions' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Integrations', href: '/integrations' },
    { name: 'API Documentation', href: '/api-docs' },
  ];

  const companyLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Careers', href: '/careers' },
    { name: 'Blog', href: '/blog' },
    { name: 'Press Kit', href: '/press' },
    { name: 'Contact', href: '/contact' },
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
    <footer className="bg-gradient-to-br from-[#0f172a] via-[#1e3a5f] to-[#0f172a] text-white relative overflow-hidden" >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#568fce] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#fdcb16] rounded-full blur-3xl"></div>
      </div>

      {/* Main Footer Content */}
     <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-15">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Company Info - Spans 2 columns */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4 group">
              <span className="text-3xl font-bold bg-gradient-to-r from-[#568fce] to-[#fdcb16] bg-clip-text text-transparent group-hover:scale-105 transition-transform inline-block">
                SuperBot
              </span>
            </Link>
            
            <p className="text-slate-300 leading-relaxed mb-6 max-w-md text-sm">
              AI-Powered voice agents that transform customer communication. 
              Available 24/7, zero infrastructure cost, enterprise-grade security.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a
                href="tel:+918645662777"
                className="flex items-center text-slate-300 hover:text-[#568fce] transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center mr-3 group-hover:bg-[#568fce] transition-colors">
                  <FaMobile size={16} />
                </div>
                <span className="text-sm">+91-8645662777 (India)</span>
              </a>
              
              <a
                href="tel:+14157024085"
                className="flex items-center text-slate-300 hover:text-[#568fce] transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center mr-3 group-hover:bg-blue-600 transition-colors">
                  <FaMobile size={16} />
                </div>
                <span className="text-sm">+1-415-7024085 (USA)</span>
              </a>
              
              <a
                href="mailto:sales@superbot.one"
                className="flex items-center text-slate-300 hover:text-[#568fce] transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center mr-3 group-hover:bg-blue-600 transition-colors">
                  <FaEnvelope size={16} />
                </div>
                <span className="text-sm">sales@superbot.one</span>
              </a>
            </div>

            
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-[#568fce] to-[#fdcb16] bg-clip-text text-transparent">
              Product
            </h3>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-all duration-300 text-sm hover:translate-x-1 inline-block"
                  >
                    → {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-[#568fce] to-[#fdcb16] bg-clip-text text-transparent">
              Company
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-all duration-300 text-sm hover:translate-x-1 inline-block"
                  >
                    → {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-[#568fce] to-[#fdcb16] bg-clip-text text-transparent">
              Connect With Us
            </h3>
            <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-[#568fce]/50`}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700/50 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-10">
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
                <p className="text-slate-300 text-sm font-medium">
                  © {currentYear} SuperBot. All Rights Reserved.
                </p>
                <p className="text-slate-500 text-xs flex items-center gap-2">
                  Powered by 
                  <span className="text-slate-400 font-semibold">Pinnacle Works</span>
                </p>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-6 flex-wrap justify-center">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-green-500/50 transition-all duration-300 group">
                <FaShieldAlt className="text-green-400 group-hover:scale-110 transition-transform" size={16} />
                <span className="text-slate-300 text-sm font-medium">ISO Certified</span>
              </div>
              
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 group">
                <FaCheckCircle className="text-blue-400 group-hover:scale-110 transition-transform" size={16} />
                <span className="text-slate-300 text-sm font-medium">GDPR Compliant</span>
              </div>
              
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-yellow-500/50 transition-all duration-300 group">
                <FaBolt className="text-yellow-400 group-hover:scale-110 transition-transform" size={16} />
                <span className="text-slate-300 text-sm font-medium">99.9% Uptime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


