import { useLanguage } from '@/Contexts/LanguageContext';
import { teamImages } from '@/Data/media';
import RevealCard from '../../Components/RevealCard';
import SectionHeading from '../../Components/SectionHeading';

export default function TeamSection() {
    const { copy } = useLanguage();

    return (
        <section aria-labelledby="team-heading" className="section team-section">
            <div className="content-width">
                <SectionHeading
                    centered
                    description={copy.team.description}
                    eyebrow={copy.team.eyebrow}
                    id="team-heading"
                    title={copy.team.title}
                />
                <div className="team-grid">
                    {copy.team.members.map((member, index) => (
                        <RevealCard className="team-card" key={member.name}>
                            <img
                                alt=""
                                loading="lazy"
                                src={teamImages[index]}
                            />
                            <h3>{member.name}</h3>
                            <p>{member.role}</p>
                        </RevealCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
