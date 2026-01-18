import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { CheckCircle, Award, Users, FileCheck } from 'lucide-react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  
  const [counters, setCounters] = useState({ years: 0, transactions: 0, clients: 0 })

  const features = [
    { icon: <FileCheck className="w-6 h-6" />, text: 'سرعة الإنجاز' },
    { icon: <CheckCircle className="w-6 h-6" />, text: 'الدقة والمتابعة' },
    { icon: <Award className="w-6 h-6" />, text: 'الالتزام بالأنظمة والقوانين' },
    { icon: <Users className="w-6 h-6" />, text: 'تسهيل الإجراءات على العملاء' },
  ]

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const stepDuration = duration / steps

      let currentStep = 0
      const interval = setInterval(() => {
        currentStep++
        const progress = currentStep / steps

        setCounters({
          years: Math.floor(15 * progress),
          transactions: Math.floor(10000 * progress),
          clients: Math.floor(5000 * progress),
        })

        if (currentStep >= steps) {
          clearInterval(interval)
          setCounters({ years: 15, transactions: 10000, clients: 5000 })
        }
      }, stepDuration)

      return () => clearInterval(interval)
    }
  }, [isInView])

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            من نحن
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            شركة تمام لتعقيب المعاملات هي شركة رائدة في مجال إتمام المعاملات الحكومية في دولة الكويت. 
            نتميز بخبرة طويلة وكفاءة عالية في التعامل مع جميع الجهات الحكومية لتقديم أفضل الخدمات لعملائنا.
          </p>
        </motion.div>

        {/* Animated Counters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <motion.div
            className="glass p-8 rounded-2xl text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <div className="text-5xl font-bold gradient-text mb-2">
              {counters.years}+
            </div>
            <div className="text-xl text-gray-300">سنوات الخبرة</div>
          </motion.div>

          <motion.div
            className="glass p-8 rounded-2xl text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <div className="text-5xl font-bold gradient-text mb-2">
              {counters.transactions.toLocaleString()}+
            </div>
            <div className="text-xl text-gray-300">معاملة منجزة</div>
          </motion.div>

          <motion.div
            className="glass p-8 rounded-2xl text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <div className="text-5xl font-bold gradient-text mb-2">
              {counters.clients.toLocaleString()}+
            </div>
            <div className="text-xl text-gray-300">عميل راضٍ</div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="glass p-6 rounded-xl flex flex-col items-center text-center space-y-3"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="text-secondary">{feature.icon}</div>
              <div className="text-lg font-semibold">{feature.text}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
