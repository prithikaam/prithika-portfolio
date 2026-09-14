const certifications = [
  {
    id: 1,
    title: "AWS Machine Learning Foundation",
    issuer: "AWS"
  },
  {
    id: 2,
    title: "Dynamic Web Development",
    issuer: "NxtWave"
  },
  {
    id: 3,
    title: "Cloud Infrastructure Certified Foundations Associate",
    issuer: "Oracle"
  },
  {
    id: 4,
    title: "Enterprise Design Thinking Co-Creator",
    issuer: "IBM"
  },
  {
    id: 5,
    title: "Prompt Engineering Essentials",
    issuer: "Analytics Vidhya"
  },
  {
    id: 6,
    title: "Introduction to Python",
    issuer: "ByteXL"
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="section">
      <div className="section-header">
        <h2 className="section-title">Certifications</h2>
        <p className="section-subtitle">Professional credentials and courses</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert) => (
          <div key={cert.id} className="card p-6 card-hover">
            <h3 className="text-base font-semibold text-text mb-2">{cert.title}</h3>
            <p className="text-sm text-text3">{cert.issuer}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
