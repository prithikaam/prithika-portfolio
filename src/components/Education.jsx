const educationData = [
  {
    id: 1,
    degree: "B.Sc. Information Technology",
    institution: "Dr. SNS Rajalakshmi College of Arts & Science, Coimbatore",
    period: "2024 – 2027",
    score: "CGPA: 9.2"
  },
  {
    id: 2,
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Senaithalaivar Higher Secondary School, Tirunelveli",
    period: "2023 – 2024",
    score: "Percentage: 80%"
  },
  {
    id: 3,
    degree: "Industry-Ready Training",
    institution: "NxtWave Academy",
    period: "2025 – 2027",
    description: "Professional training in Full Stack Development and emerging technologies, with a focus on building practical, industry-ready software skills.",
    score: "Full Stack Development"
  }
];

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="section-header">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">Learning as a craft</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {educationData.map((edu) => (
          <div key={edu.id} className="card p-8 card-hover">
            <h3 className="text-xl font-bold text-text mb-2">{edu.degree}</h3>
            <h4 className="text-base font-medium text-accent mb-2">{edu.institution}</h4>
            <p className="text-sm text-text3 mb-4">{edu.period}</p>
            {edu.description && (
              <p className="text-sm text-text2 leading-relaxed mb-4">{edu.description}</p>
            )}
            <div className="inline-block px-4 py-1.5 text-sm font-medium bg-surface2 border border-border rounded">
              {edu.score}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
