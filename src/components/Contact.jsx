import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const validate = () => {
    let tempErrors = {};
    if (!formData.name) tempErrors.name = "Name is required";
    if (!formData.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
    }
    if (!formData.message) tempErrors.message = "Message is required";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: "a8da1521-5e33-4d73-97ab-d671cd544c7c",
            name: formData.name,
            email: formData.email,
            message: formData.message,
          }),
        });
        
        const result = await response.json();
        if (result.success) {
          setIsSubmitted(true);
          setSubmitMessage("Message sent successfully!");
          setFormData({ name: '', email: '', message: '' });
        } else {
          setIsSubmitted(true);
          setSubmitMessage(result.message || "Something went wrong.");
        }
      } catch (error) {
        setIsSubmitted(true);
        setSubmitMessage("Network error. Please try again.");
      } finally {
        setIsSubmitting(false);
        setTimeout(() => {
          setIsSubmitted(false);
          setSubmitMessage('');
        }, 5000);
      }
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <section id="contact" className="w-full py-20 bg-slate-50 dark:bg-darkNavy transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4 md:px-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pb-12 text-center"
        >
          <p className="text-4xl font-bold inline border-b-4 border-primary text-slate-800 dark:text-white">Contact</p>
          <p className="py-6 text-slate-600 dark:text-gray-400">Let's build something amazing together</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 mt-8">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8 rounded-2xl h-fit"
          >
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Get In Touch</h3>
            <p className="text-slate-600 dark:text-gray-300 mb-8">
              Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="flex flex-col gap-6">
              <a href="mailto:prithikaam@gmail.com" className="flex items-center gap-4 text-slate-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <FaEnvelope size={20} />
                </div>
                <span className="font-medium text-lg">prithikaam@gmail.com</span>
              </a>
              <a href="tel:9791925736" className="flex items-center gap-4 text-slate-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <FaPhone size={20} />
                </div>
                <span className="font-medium text-lg">+91 97919 25736</span>
              </a>
              <a href="https://www.linkedin.com/in/prithika-mariappan" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-slate-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <FaLinkedin size={20} />
                </div>
                <span className="font-medium text-lg">LinkedIn</span>
              </a>
              <a href="https://github.com/prithikaam" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-slate-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <FaGithub size={20} />
                </div>
                <span className="font-medium text-lg">GitHub</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl flex flex-col gap-6">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Send a Message</h3>
              
              <div className="flex flex-col">
                <input 
                  type="text" 
                  name="name" 
                  placeholder="Your Name" 
                  value={formData.name}
                  onChange={handleChange}
                  className={`p-3 bg-transparent border-2 ${errors.name ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} rounded-lg text-slate-800 dark:text-white focus:outline-none focus:border-primary transition-colors`}
                />
                {errors.name && <span className="text-red-500 text-sm mt-1">{errors.name}</span>}
              </div>

              <div className="flex flex-col">
                <input 
                  type="email" 
                  name="email" 
                  placeholder="Your Email" 
                  value={formData.email}
                  onChange={handleChange}
                  className={`p-3 bg-transparent border-2 ${errors.email ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} rounded-lg text-slate-800 dark:text-white focus:outline-none focus:border-primary transition-colors`}
                />
                {errors.email && <span className="text-red-500 text-sm mt-1">{errors.email}</span>}
              </div>

              <div className="flex flex-col">
                <textarea 
                  name="message" 
                  rows="5" 
                  placeholder="Your Message" 
                  value={formData.message}
                  onChange={handleChange}
                  className={`p-3 bg-transparent border-2 ${errors.message ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} rounded-lg text-slate-800 dark:text-white focus:outline-none focus:border-primary transition-colors resize-none`}
                ></textarea>
                {errors.message && <span className="text-red-500 text-sm mt-1">{errors.message}</span>}
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-lg shadow-lg hover:shadow-primary/50 transition-all duration-300 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:scale-[1.02]'}`}
              >
                {isSubmitting ? 'Sending...' : "Let's Talk"}
              </button>

              {isSubmitted && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`font-medium text-center mt-2 ${submitMessage.includes('error') || submitMessage.includes('wrong') ? 'text-red-500' : 'text-green-500'}`}
                >
                  {submitMessage}
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
