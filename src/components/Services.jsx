import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Building2, Landmark, Flame, Users, Shield, CreditCard,
  X, FileText, ArrowRight, CheckCircle
} from 'lucide-react'

const Services = () => {
  const [activeTab, setActiveTab] = useState(0)
  const [selectedService, setSelectedService] = useState(null)

  const services = [
    {
      id: 'commerce',
      name: 'وزارة التجارة',
      icon: <Building2 className="w-8 h-8" />,
      color: 'from-blue-500 to-blue-700',
      items: [
        { name: 'تأسيس شركات (منزلية - تجارية)', docs: ['نسخة من البطاقة المدنية', 'نسخة من جواز السفر', 'عقد إيجار'] },
        { name: 'تجديد التراخيص', docs: ['الترخيص السابق', 'بطاقة مدنية'] },
        { name: 'تغيير النشاط والعنوان', docs: ['الترخيص الحالي', 'مستندات جديدة'] },
        { name: 'التنازل والشراكات', docs: ['عقد التنازل', 'مستندات الشركة'] },
        { name: 'خدمات أخرى (20+ خدمة)', docs: ['تختلف حسب الخدمة'] },
      ]
    },
    {
      id: 'municipality',
      name: 'البلدية',
      icon: <Landmark className="w-8 h-8" />,
      color: 'from-green-500 to-green-700',
      items: [
        { name: 'تراخيص الإعلانات', docs: ['رسم معماري', 'موافقة المالك', 'بطاقة مدنية'] },
        { name: 'التراخيص الصحية', docs: ['شهادة صحية', 'رسم المكان', 'بطاقة مدنية'] },
      ]
    },
    {
      id: 'fire',
      name: 'قوة الإطفاء',
      icon: <Flame className="w-8 h-8" />,
      color: 'from-red-500 to-red-700',
      items: [
        { name: 'إصدار وتجديد تراخيص المطافي', docs: ['رسم المكان', 'شهادة السلامة', 'بطاقة مدنية'] },
      ]
    },
    {
      id: 'labor',
      name: 'الهيئة العامة للقوى العاملة',
      icon: <Users className="w-8 h-8" />,
      color: 'from-purple-500 to-purple-700',
      items: [
        { name: 'فتح ملفات الشؤون', docs: ['عقد عمل', 'جواز السفر', 'صور شخصية'] },
        { name: 'تصاريح وإقامات العمل', docs: ['شهادة صحية', 'عقد عمل', 'جواز سفر'] },
        { name: 'أذونات السفر', docs: ['بطاقة إقامة', 'جواز السفر', 'عقد عمل'] },
      ]
    },
    {
      id: 'residency',
      name: 'شؤون الإقامة',
      icon: <Shield className="w-8 h-8" />,
      color: 'from-cyan-500 to-cyan-700',
      items: [
        { name: 'تجديد الإقامات (أونلاين ويدوي)', docs: ['الإقامة المنتهية', 'جواز السفر', 'عقد عمل'] },
        { name: 'نقل الكفالة', docs: ['إقامة سابقة', 'عقد عمل جديد', 'جواز سفر'] },
        { name: 'إصدار الفيز', docs: ['جواز السفر', 'عقد عمل', 'صور شخصية'] },
      ]
    },
    {
      id: 'civil',
      name: 'الهيئة العامة للمعلومات المدنية',
      icon: <CreditCard className="w-8 h-8" />,
      color: 'from-amber-500 to-amber-700',
      items: [
        { name: 'تجديد البطاقات المدنية', docs: ['البطاقة المنتهية', 'صور شخصية'] },
        { name: 'إصدار بطاقات جديدة', docs: ['شهادة الميلاد', 'صور شخصية'] },
        { name: 'تحديث الجهات', docs: ['البطاقة المدنية', 'مستندات التحديث'] },
      ]
    },
  ]

  const steps = [
    'التواصل معنا وتحديد الخدمة',
    'تقديم المستندات المطلوبة',
    'متابعة الإجراءات مع الجهات المعنية',
    'استلام المعاملة المنجزة',
  ]

  return (
    <section id="services" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            خدماتنا
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            نقدم خدمات شاملة لجميع الجهات الحكومية في الكويت
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {services.map((service, index) => (
            <motion.button
              key={service.id}
              onClick={() => setActiveTab(index)}
              className={`glass px-6 py-3 rounded-full flex items-center gap-2 ripple ${
                activeTab === index ? 'glass-strong border-2 border-secondary' : ''
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {service.icon}
              <span className="hidden md:inline">{service.name}</span>
            </motion.button>
          ))}
        </div>

        {/* Services List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services[activeTab].items.map((item, index) => (
              <motion.div
                key={index}
                className="glass p-6 rounded-xl cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                onClick={() => setSelectedService({ ...item, department: services[activeTab].name })}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold">{item.name}</h3>
                  <ArrowRight className="w-5 h-5 text-secondary flex-shrink-0" />
                </div>
                <div className="text-sm text-gray-300">
                  اضغط لمعرفة المستندات المطلوبة
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Service Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              className="glass-strong max-w-2xl w-full p-8 rounded-2xl max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">{selectedService.name}</h3>
                <button
                  onClick={() => setSelectedService(null)}
                  className="glass p-2 rounded-full ripple"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="mb-6">
                <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-secondary" />
                  المستندات المطلوبة:
                </h4>
                <ul className="space-y-2">
                  {selectedService.docs.map((doc, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="text-xl font-semibold mb-4">خطوات الإجراء:</h4>
                <ol className="space-y-2 list-decimal list-inside">
                  {steps.map((step, index) => (
                    <li key={index} className="text-gray-300">{step}</li>
                  ))}
                </ol>
              </div>

              <a
                href="#contact"
                className="block w-full bg-gradient-to-r from-secondary to-accent py-3 rounded-full text-center font-semibold ripple"
                onClick={() => setSelectedService(null)}
              >
                ابدأ الآن
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Services
