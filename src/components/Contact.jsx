import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Phone, Mail, MessageCircle } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.')
      setFormData({ name: '', phone: '', email: '', service: '', message: '' })
      setIsSubmitting(false)
    }, 1000)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const services = [
    'وزارة التجارة',
    'البلدية',
    'قوة الإطفاء',
    'الهيئة العامة للقوى العاملة',
    'شؤون الإقامة',
    'الهيئة العامة للمعلومات المدنية',
    'خدمة أخرى',
  ]

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'الهاتف',
      details: ['66679855', '66698757'],
      link: 'tel:+96566679855',
      color: 'from-green-500 to-green-700',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'البريد الإلكتروني',
      details: ['tmam.p.kw@gmail.com'],
      link: 'mailto:tmam.p.kw@gmail.com',
      color: 'from-blue-500 to-blue-700',
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: 'واتساب',
      details: ['66679855', '66698757'],
      link: 'https://wa.me/96566679855',
      color: 'from-green-400 to-green-600',
    },
  ]

  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            تواصل معنا
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            نحن هنا لمساعدتك في إتمام معاملاتك الحكومية
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass-strong p-8 rounded-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      الاسم الكامل *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full glass p-4 rounded-lg outline-none focus:ring-2 focus:ring-secondary text-white placeholder-gray-400"
                      placeholder="أدخل اسمك"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      رقم الهاتف *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full glass p-4 rounded-lg outline-none focus:ring-2 focus:ring-secondary text-white placeholder-gray-400"
                      placeholder="5xxxxxxx"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full glass p-4 rounded-lg outline-none focus:ring-2 focus:ring-secondary text-white placeholder-gray-400"
                    placeholder="example@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    الخدمة المطلوبة *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full glass p-4 rounded-lg outline-none focus:ring-2 focus:ring-secondary text-white"
                  >
                    <option value="">اختر الخدمة</option>
                    {services.map((service, index) => (
                      <option key={index} value={service} className="bg-dark">
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    الرسالة *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full glass p-4 rounded-lg outline-none focus:ring-2 focus:ring-secondary text-white placeholder-gray-400 resize-none"
                    placeholder="أخبرنا عن معاملتك..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-secondary to-accent py-4 rounded-lg font-semibold flex items-center justify-center gap-2 ripple"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    'جاري الإرسال...'
                  ) : (
                    <>
                      <span>إرسال الرسالة</span>
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                target={info.link.includes('http') ? '_blank' : undefined}
                rel={info.link.includes('http') ? 'noopener noreferrer' : undefined}
                className="block glass p-6 rounded-xl ripple"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className={`inline-flex p-3 rounded-full bg-gradient-to-br ${info.color} mb-4`}>
                  {info.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{info.title}</h3>
                {info.details.map((detail, i) => (
                  <p key={i} className="text-gray-300">{detail}</p>
                ))}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
