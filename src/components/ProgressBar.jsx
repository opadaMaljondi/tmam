import { motion } from 'framer-motion'

const ProgressBar = ({ progress }) => {
  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-darkLight z-50">
      <motion.div
        className="h-full bg-gradient-to-r from-secondary via-accent to-secondary"
        style={{ width: `${progress}%` }}
        transition={{ duration: 0.1 }}
      />
    </div>
  )
}

export default ProgressBar
