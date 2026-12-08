import Image from 'next/image';
import { UserRound } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { team } from '@/data/content';
import styles from './Team.module.css';

function Portrait({ member }) {
  return (
    <div className={styles.portrait}>
      {member.photo ? (
        <Image
          src={member.photo}
          alt={`Portrait of ${member.name}, ${member.designation}`}
          fill
          sizes="(max-width: 560px) 100vw, (max-width: 1023px) 50vw, 25vw"
          className={styles.image}
        />
      ) : (
        <div className={styles.placeholder}>
          <UserRound size={56} strokeWidth={0.75} aria-hidden="true" />
          <span>Photograph to be added</span>
        </div>
      )}
    </div>
  );
}

export default function Team() {
  return (
    <section id="team" className="section" aria-labelledby="team-title">
      <div className="container">
        <Reveal>
          <h2 id="team-title" className={`heading ${styles.title}`}>
            Meet the Professionals Behind Our Expertise.
          </h2>
        </Reveal>

        <ul className={styles.grid}>
          {team.map((member, index) => (
            <Reveal as="li" key={member.designation} delay={index * 0.08} className={styles.profile}>
              <Portrait member={member} />
              <h3 className={styles.name}>{member.name}</h3>
              <p className={styles.designation}>{member.designation}</p>
              <dl className={styles.details}>
                <div>
                  <dt>Qualification</dt>
                  <dd>{member.qualification}</dd>
                </div>
                <div>
                  <dt>Experience</dt>
                  <dd>{member.experience}</dd>
                </div>
                <div>
                  <dt>Expertise</dt>
                  <dd>{member.expertise.join(', ')}</dd>
                </div>
              </dl>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
