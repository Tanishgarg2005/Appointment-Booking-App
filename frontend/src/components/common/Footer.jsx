import { CalendarDays, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { href: '#', label: 'Explore Services' },
    { href: '#', label: 'For Providers' },
    { href: '#', label: 'Resources' },
    { href: '#', label: 'Contact Support' },
  ];

  const legalLinks = [
    { href: '#', label: 'Terms of Service' },
    { href: '#', label: 'Privacy Policy' },
    { href: '#', label: 'Cookie Policy' },
  ];

  const socialLinks = [
    { href: '#', icon: Facebook },
    { href: '#', icon: Twitter },
    { href: '#', icon: Instagram },
    { href: '#', icon: Linkedin },
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-2 text-gray-900">
              <CalendarDays className="h-7 w-7 text-gray-900" />
              <span className="font-bold text-xl tracking-tight">SABS</span>
            </a>
            <p className="mt-4 text-gray-600">
              Seamlessly book, manage, and track your appointments with top service providers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-600 hover:text-blue-600 transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-gray-900">Legal</h3>
            <ul className="mt-4 space-y-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-600 hover:text-blue-600 transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect With Us */}
          <div>
            <h3 className="font-semibold text-gray-900">Connect With Us</h3>
            <div className="flex mt-4 space-x-4">
              {socialLinks.map((link, index) => (
                <a key={index} href={link.href} className="text-gray-500 hover:text-blue-600 transition-colors duration-300">
                  <link.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-gray-200 pt-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} SABS Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

