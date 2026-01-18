import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

const WhatsAppFloat = () => {
  return (
    <motion.a
      href="https://wa.me/96566679855"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-[9999] glass-strong p-4 rounded-full ripple"
      style={{ position: 'fixed' }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
    >
      <MessageCircle className="w-8 h-8 text-green-400" />
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
        1
      </span>
    </motion.a>
  )
}

export default WhatsAppFloat
