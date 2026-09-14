import { FaTrophy } from 'react-icons/fa';

const achievements = [
  {
    id: 1,
    title: "300+ LeetCode Problems Solved",
    description: "Consistently practicing algorithmic problem-solving and data structures"
  },
  {
    id: 2,
    title: "Hackathon Participation",
    description: "Participated in hackathons and technical workshops to enhance practical skills"
  },
  {
    id: 3,
    title: "Department Academic Rank Holder",
    description: "Achieved academic excellence in Information Technology studies"
  },
  {
    id: 4,
    title: "Multiple Certifications",
    description: "Earned certifications in AI, Full Stack Development, and Cloud technologies"
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="section">
      <div className="section-header">
        <h2 className="section-title">Achievements</h2>
        <p className="section-subtitle">Moments, not milestones</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {achievements.map((achievement) => (
          <div key={achievement.id} className="card p-6 card-hover">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent mb-4">
              <FaTrophy size={18} aria-hidden="true" />
            </div>
            <h3 className="text-base font-semibold text-text mb-2">{achievement.title}</h3>
            <p className="text-sm text-text3">{achievement.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
