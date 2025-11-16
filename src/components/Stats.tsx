import { motion } from "framer-motion"

const stats = [
  { value: "500+", label: "Businesses Transformed" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "10+", label: "Years of Excellence" },
  { value: "50+", label: "Expert Consultants" },
]

export function Stats() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Proven Track Record
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Numbers that speak to our commitment and expertise
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3">
                {stat.value}
              </div>
              <div className="text-base sm:text-lg text-primary-foreground/90">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
