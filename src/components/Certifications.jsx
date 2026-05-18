import { motion } from 'framer-motion';
import { FaCertificate } from 'react-icons/fa';

const certs = [
  {
    id: 1,
    title: "Prompt Engineering Essentials",
    issuer: "Analytics Vidhya"
  },
  {
    id: 2,
    title: "Building Your Own Dynamic Web",
    issuer: "NxtWave"
  },
  {
    id: 3,
    title: "Introduction to Python",
    issuer: "ByteXL"
  },
  {
    id: 4,
    title: "Introduction to Database Management",
    issuer: "NxtWave"
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="w-full py-20 bg-slate-100 dark:bg-[#060a13] transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4 md:px-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pb-12 text-center"
        >
          <p className="text-4xl font-bold inline border-b-4 border-primary text-slate-800 dark:text-white">Certifications</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 rounded-2xl flex flex-col items-center text-center group hover:bg-gradient-to-br from-primary/10 to-secondary/10 transition-colors duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-secondary dark:text-blue-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                <FaCertificate size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{cert.title}</h3>
              <p className="text-primary dark:text-accent font-medium text-sm">{cert.issuer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
