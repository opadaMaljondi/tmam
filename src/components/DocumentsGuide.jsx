import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Search, CheckCircle2, ChevronDown } from 'lucide-react'

const DocumentsGuide = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedService, setExpandedService] = useState(null)

  const servicesDocs = [
    {
      service: 'تأسيس شركات',
      department: 'وزارة التجارة',
      documents: [
        'نسخة من البطاقة المدنية لجميع الشركاء',
        'نسخة من جواز السفر',
        'عقد إيجار أو سند ملكية للمقر',
        'شهادة عدم تعارض الاسم',
        'رسم معتمد للمقر',
      ]
    },
    {
      service: 'تجديد التراخيص',
      department: 'وزارة التجارة',
      documents: [
        'الترخيص السابق',
        'بطاقة مدنية محدثة',
        'إيصال دفع الرسوم',
        'تعهد بالموافقة',
      ]
    },
    {
      service: 'تراخيص الإعلانات',
      department: 'البلدية',
      documents: [
        'رسم معماري للمكان',
        'موافقة المالك',
        'بطاقة مدنية',
        'موافقة الجيران (إن وجدت)',
      ]
    },
    {
      service: 'التراخيص الصحية',
      department: 'البلدية',
      documents: [
        'شهادة صحية للممارس',
        'رسم المكان',
        'بطاقة مدنية',
        'شهادة سلامة الغذاء',
      ]
    },
    {
      service: 'تجديد الإقامات',
      department: 'شؤون الإقامة',
      documents: [
        'الإقامة المنتهية',
        'جواز السفر صالح',
        'عقد عمل ساري',
        'شهادة صحية',
        'صور شخصية',
      ]
    },
    {
      service: 'فتح ملفات الشؤون',
      department: 'الهيئة العامة للقوى العاملة',
      documents: [
        'عقد عمل أصلي',
        'جواز السفر',
        'صور شخصية (خلفية بيضاء)',
        'شهادة صحية',
        'البطاقة المدنية للكفيل',
      ]
    },
  ]

  const filteredServices = servicesDocs.filter(item =>
    item.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.department.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <section id="documents" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            دليل الأوراق المطلوبة
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            دليل شامل بجميع المستندات المطلوبة لكل خدمة
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          className="max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="glass p-4 rounded-full flex items-center gap-4">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="ابحث عن خدمة..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-white placeholder-gray-400"
            />
          </div>
        </motion.div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredServices.map((item, index) => (
            <motion.div
              key={index}
              className="glass rounded-xl overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <button
                onClick={() => setExpandedService(expandedService === index ? null : index)}
                className="w-full p-6 flex items-center justify-between text-right"
              >
                <div className="flex items-center gap-4">
                  <FileText className="w-6 h-6 text-secondary" />
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{item.service}</h3>
                    <p className="text-sm text-gray-400">{item.department}</p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: expandedService === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </motion.div>
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: expandedService === index ? 'auto' : 0,
                  opacity: expandedService === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 pt-0">
                  <ul className="space-y-3">
                    {item.documents.map((doc, docIndex) => (
                      <motion.li
                        key={docIndex}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{
                          opacity: expandedService === index ? 1 : 0,
                          x: expandedService === index ? 0 : -20,
                        }}
                        transition={{ delay: docIndex * 0.05 }}
                      >
                        <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">{doc}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <motion.div
            className="text-center py-12 text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            لا توجد نتائج للبحث
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default DocumentsGuide
