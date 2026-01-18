import { motion } from 'framer-motion'
import { MessageCircle, FileText, Settings, CheckCircle } from 'lucide-react'

const Process = () => {
  const steps = [
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: 'التواصل معنا',
      description: 'تواصل معنا عبر الهاتف أو الواتساب لتحديد الخدمة المطلوبة',
      color: 'from-blue-500 to-blue-700',
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'تقديم المستندات',
      description: 'قم بتقديم جميع المستندات المطلوبة بشكل منظم',
      color: 'from-green-500 to-green-700',
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: 'بدء الإجراءات',
      description: 'نبدأ فوراً في إتمام الإجراءات مع الجهات المعنية',
      color: 'from-purple-500 to-purple-700',
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'المتابعة المستمرة',
      description: 'نوفر لك متابعة مستمرة لحالة المعاملة',
      color: 'from-amber-500 to-amber-700',
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'الإنجاز والتسليم',
      description: 'استلم معاملتك المنجزة بكل سهولة',
      color: 'from-cyan-500 to-cyan-700',
    },
  ]

  return (
    <section id="process" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            كيف نعمل
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            عملية بسيطة وسهلة لإنجاز معاملاتك بكل أمان وسرعة
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line (Hidden on mobile) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-secondary via-accent to-secondary transform -translate-y-1/2 opacity-20" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                {/* Connector Line (for mobile/tablet) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block lg:hidden absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-secondary to-transparent" />
                )}

                <motion.div
                  className="glass p-6 rounded-2xl text-center h-full"
                  whileHover={{ scale: 1.05, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Step Number */}
                  <div className="relative inline-flex items-center justify-center mb-4">
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-full blur-lg opacity-50`} />
                    <div className={`relative bg-gradient-to-br ${step.color} p-4 rounded-full text-white`}>
                      {step.icon}
                    </div>
                    <div className="absolute -top-2 -left-2 bg-accent text-dark w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-300 text-sm">{step.description}</p>
                </motion.div>

                {/* Arrow (Hidden on desktop, shown on mobile/tablet) */}
                {index < steps.length - 1 && (
                  <motion.div
                    className="hidden md:flex lg:hidden absolute top-24 left-1/2 transform -translate-x-1/2 text-secondary"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Process
