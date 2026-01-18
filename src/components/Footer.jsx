import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { Phone, Mail, MessageCircle } from 'lucide-react'

const Footer = () => {
  const quickLinks = [
    { name: 'الرئيسية', to: 'hero' },
    { name: 'من نحن', to: 'about' },
    { name: 'خدماتنا', to: 'services' },
    { name: 'دليل الأوراق', to: 'documents' },
    { name: 'كيف نعمل', to: 'process' },
    { name: 'تواصل معنا', to: 'contact' },
  ]

  return (
    <footer className="relative py-12 px-4 border-t border-white/10">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4 gradient-text">
              شركة تمام لتعقيب المعاملات
            </h3>
            <p className="text-gray-300 mb-4">
              ننجز معاملاتك الحكومية بكل سرعة ودقة في دولة الكويت
            </p>
            <div className="flex gap-4">
              <motion.a
                href="https://wa.me/96566679855"
                target="_blank"
                rel="noopener noreferrer"
                className="glass p-3 rounded-full ripple bg-green-500/20 border border-green-400/30"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.9 }}
                title="واتساب"
              >
                <MessageCircle className="w-6 h-6 text-green-400" strokeWidth={2} />
              </motion.a>
              <motion.a
                href="mailto:tmam.p.kw@gmail.com"
                className="glass p-3 rounded-full ripple"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.9 }}
                title="البريد الإلكتروني"
              >
                <Mail className="w-6 h-6 text-secondary" strokeWidth={2} />
              </motion.a>
              <motion.a
                href="tel:+96566679855"
                className="glass p-3 rounded-full ripple"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.9 }}
                title="الهاتف"
              >
                <Phone className="w-6 h-6 text-secondary" strokeWidth={2} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-xl font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.to}
                    smooth={true}
                    duration={800}
                    className="text-gray-300 hover:text-secondary transition-colors cursor-pointer"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-xl font-bold mb-4">معلومات الاتصال</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-secondary" />
                <span>66679855 / 66698757</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-secondary" />
                <a href="mailto:tmam.p.kw@gmail.com" className="hover:text-secondary transition-colors">
                  tmam.p.kw@gmail.com
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 text-center text-gray-400">
          <p>
            © {new Date().getFullYear()} شركة تمام لتعقيب المعاملات. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
