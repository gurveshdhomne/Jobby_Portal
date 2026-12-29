import './index.css'
const SkillCard = ({skill}) => <div className="skill-card"><img src={skill.imageUrl} alt={skill.name} /><span>{skill.name}</span></div>
export default SkillCard
