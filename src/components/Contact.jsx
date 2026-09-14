import { useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaCode } from 'react-icons/fa';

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
    <section id="contact" className="section">
      <div className="section-header text-center">
        <h2 className="section-title">Let's build something meaningful</h2>
        <p className="section-subtitle mx-auto">
          Interested in collaboration, internships, or software development opportunities? Feel free to connect with me.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mt-12">
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-text mb-6">Get In Touch</h3>
          
          <div className="flex flex-col gap-6">
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=prithikaam@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-text hover:text-accent transition-colors">
              <div className="w-12 h-12 rounded-lg bg-surface2 border border-border flex items-center justify-center text-accent">
                <FaEnvelope size={20} />
              </div>
              <div>
                <p className="text-sm text-text3">Email</p>
                <p className="font-medium">prithikaam@gmail.com</p>
              </div>
            </a>
            <a href="tel:9791925736" className="flex items-center gap-4 text-text hover:text-accent transition-colors">
              <div className="w-12 h-12 rounded-lg bg-surface2 border border-border flex items-center justify-center text-accent">
                <FaPhone size={20} />
              </div>
              <div>
                <p className="text-sm text-text3">Phone</p>
                <p className="font-medium">+91 97919 25736</p>
              </div>
            </a>
            <a href="https://linkedin.com/in/prithika-mariappan" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-text hover:text-accent transition-colors">
              <div className="w-12 h-12 rounded-lg bg-surface2 border border-border flex items-center justify-center text-accent">
                <FaLinkedin size={20} />
              </div>
              <div>
                <p className="text-sm text-text3">LinkedIn</p>
                <p className="font-medium">linkedin.com/in/prithika-mariappan</p>
              </div>
            </a>
            <a href="https://github.com/prithikaam" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-text hover:text-accent transition-colors">
              <div className="w-12 h-12 rounded-lg bg-surface2 border border-border flex items-center justify-center text-accent">
                <FaGithub size={20} />
              </div>
              <div>
                <p className="text-sm text-text3">GitHub</p>
                <p className="font-medium">github.com/prithikaam</p>
              </div>
            </a>
            <a href="https://leetcode.com/u/prithikamariappan/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-text hover:text-accent transition-colors">
              <div className="w-12 h-12 rounded-lg bg-surface2 border border-border flex items-center justify-center text-accent">
                <FaCode size={20} />
              </div>
              <div>
                <p className="text-sm text-text3">LeetCode</p>
                <p className="font-medium">leetcode.com/u/prithikamariappan</p>
              </div>
            </a>
          </div>
        </div>

        <div>
          <form onSubmit={handleSubmit} className="card p-8 flex flex-col gap-6">
            <h3 className="text-xl font-bold text-text mb-2">Send a Message</h3>
            
            <div className="flex flex-col">
              <input 
                type="text" 
                name="name" 
                placeholder="Your Name" 
                value={formData.name}
                onChange={handleChange}
                className={`p-3 bg-background border-2 ${errors.name ? 'border-red-500' : 'border-border'} rounded-lg text-text focus:outline-none focus:border-accent transition-colors`}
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
                className={`p-3 bg-background border-2 ${errors.email ? 'border-red-500' : 'border-border'} rounded-lg text-text focus:outline-none focus:border-accent transition-colors`}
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
                className={`p-3 bg-background border-2 ${errors.message ? 'border-red-500' : 'border-border'} rounded-lg text-text focus:outline-none focus:border-accent transition-colors resize-none`}
              ></textarea>
              {errors.message && <span className="text-red-500 text-sm mt-1">{errors.message}</span>}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`btn-primary ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>

            {isSubmitted && (
              <div className={`font-medium text-center mt-2 ${submitMessage.includes('error') || submitMessage.includes('wrong') ? 'text-red-500' : 'text-green-500'}`}>
                {submitMessage}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
