import Image, { StaticImageData } from 'next/image';
import React from 'react';

import { sectionContainer, sectionTitle, tintedSection } from '../shared.css';
import MentorBio from '../MentorBio';
import MentorBioGroup from '../MentorBioGroup';

import {
  mentorBio,
  mentorCard,
  mentorCredentials,
  mentorHeader,
  mentorImage,
  mentorImageWrapper,
  mentorInfo,
  mentorName,
  mentorsList,
} from './styles.css';

import breeImg from '@/images/clinical-compass-bree-jackson.jpg';
import carrieImg from '@/images/clinical-compass-carrie-freimuth.jpg';
import kendraImg from '@/images/clinical-compass-kendra-hammond.jpg';
import nathanielImg from '@/images/clinical-compass-nathaniel-hill.png';

interface Mentor {
  id: string;
  name: string;
  credentials: string;
  image: StaticImageData;
  bio: string[];
}

const mentors: Mentor[] = [
  {
    id: 'bree-jackson',
    name: 'Bree Jackson (Lutzow)',
    credentials: 'MA, MS, BCBA, IBA, LBA',
    image: breeImg,
    bio: [
      'Bree is a Board Certified Behavior Analyst and International Behavior Analyst with a certificate in Organizational Behavior Management who has been in the field of behavior analysis for over 12 years. She has expansive experience across settings and populations including early intervention services, clinic based services, home based services, school based services, community based services, juvenile detention, advanced social skills, adult vocational programming, and telehealth services. This has allowed her to bring a different perspective of ABA into her clinical decisions and practice. She is a contributing author to an ABA text titled “A Scientific Framework for Compassion and Social Justice: Lessons in Applied Behavior Analysis.” Her interests in ABA include applying ABA principles to create systemic change within the criminal justice system, staff retention, optimizing rapport building with key stakeholders in client care, integrating behavior analysis into health and fitness, and providing socially and culturally significant services tailored to the individual.',
      'Prior to ABA, Bree earned a Master of Science degree in Exercise Physiology. Her research was focused on metabolic disease prevention. This sustained interest in physiology translates to her personal life as a marathon and ultra-marathon runner. She is interested in combining her degrees and skill-sets to create optimal team cultures within collegiate and elite athletics by applying ABA principles to coaching strategies. Bree has volunteered with The Global Autism Project (GAP) applying her knowledge in ABA and OBM to providers in other countries. She has traveled to Indonesia and The Netherlands with GAP to assist in staff training, ensure treatment integrity, and provide clinical oversight using a multi-disciplinary model. In addition to travel, she has attended three different Leadership Academies with GAP. Leadership Academy focused on conflict resolution, goal accountability, communication, task management, and how to capitalize on individual skills to become a stronger leader.',
    ],
  },
  {
    id: 'kendra-hammond',
    name: 'Kendra Hammond',
    credentials: 'MS, BCBA (MA, MD, VA, TN, NC)',
    image: kendraImg,
    bio: [
      'My career in Applied Behavior Analysis began in Connecticut, where I started as a behavior technician in an autism-specific early intervention program. It was there that I was introduced to the science of ABA and, in particular, verbal behavior. That experience gave me a strong foundation in direct therapy, caregiver collaboration, and the unique skills required to provide effective services in a family’s home. It also sparked a lasting curiosity about how people learn, communicate, and develop meaningful connections with the world around them.',
      'My professional interests, along with my experience raising a son with an autism diagnosis, inspired me to return to school. I earned my MS in Special Education, completed a verified course sequence, and eventually became a BCBA.',
      'Since then, I’ve had the opportunity to work in a variety of settings and with individuals across a wide age range, from 3 to 33. My experience includes consulting with public schools, providing extensive in-home services, developing and running social skills groups in both private clinic and school settings, and operating my own consulting business. I’ve always enjoyed the variety that comes with working across environments and seeing how behavioral principles translate into meaningful, practical skills in everyday life. My particular interests include verbal behavior, language development, early intervention, and helping practitioners connect the science of learning to what actually happens in the real world.',
      'I’m naturally curious and tend to be interested in a little bit of everything. I enjoy exploring the science behind why we do what we do, questioning assumptions, and looking at familiar problems from different perspectives. I think that curiosity has served me well as a clinician, and I hope to bring some of that same spirit into mentorship. I enjoy thoughtful conversations, exchanging ideas, and occasionally going down an interesting rabbit hole (preferably one that eventually brings us back to the original topic!).',
      'Outside of ABA, I’ve had a somewhat unconventional career path. Before becoming a BCBA, I worked in outdoor education in Connecticut state parks, which reflects my longstanding love of nature and the outdoors. I now live in Florida, where I take full advantage of being close to the beach and the water. I’m an avid nature enthusiast and bird watcher, and I can happily spend an afternoon exploring a park, watching wildlife, or just being out on the water. At home, I share life with my father, my adult son, and two cats, so there’s never a shortage of personalities or opportunities to observe interesting behavior!',
      'I’m looking forward to getting to know my mentees, sharing experiences, discussing the science, and helping make the journey toward becoming a BCBA a little less intimidating and a lot more rewarding. I believe mentorship should be a two-way street. While I hope to offer practical guidance and perspective from my own experiences, I also enjoy learning from others. After all, one of the best things about working in this field is that there is always something new to discover.',
    ],
  },
  {
    id: 'nathaniel-hill',
    name: 'Nathaniel Hill',
    credentials: 'MA, BCBA, LBA (NY, NJ, MA)',
    image: nathanielImg,
    bio: [
      'I am an Associate Clinical Director where I lead clinical teams providing applied behavior analysis (ABA) services across New York State. I have 16 years of experience in human services. Before my current role I worked as a care manager supervisor for people with disabilities, which gave me a strong understanding of how clinical care, case coordination, and family support fit together.',
      'I especially enjoy working with individuals who show dangerous and interfering behavior. I hold a Level 1 credential from FTF Behavioral Consulting in the Practical Functional Assessment and Skill-Based Treatment (PFA/SBT) model. I use this compassionate, trauma-informed approach to build safety, trust, and meaningful skills for the people I serve and their families.',
      'I also consult with school districts. I provide behavioral assessments and help districts build ABA-informed practices, with a focus on giving rural and under-resourced schools access to cost-effective behavioral support.',
      'I care deeply about training the next generation of behavior analysts. As a supervisor, I help supervisees turn what they learn in their coursework into practical skills they can use with real clients. I also teach at the university level and am pursuing a PhD in Behavioral Science, with research focused on public policy and on strengthening the field’s voice in legislative and public settings.',
    ],
  },
  {
    id: 'carrie-freimuth',
    name: 'Carrie Freimuth',
    credentials: 'PhD, BCBA-D, LBA',
    image: carrieImg,
    bio: [
      'Carrie Freimuth is a Ph.D., board-certified behavior analyst (doctoral level), L.B.A, who has 25 years of experience in applied behavior analysis. She earned her doctorate in the Experimental Analysis of Behavior from the University of Florida in 2006, and went on to teach ABA in the state-college system of California. She has practiced in a wide variety of settings, including hospitals, clinics, homes, schools, and residential settings, and has spent many years as a quality reviewer for healthcare organizations. She is a published author in behavioral journals, such as the Journal of Applied Behavior Analysis.',
    ],
  },
];

const ClinicalMentors: React.FC = () => (
  <section className={tintedSection}>
    <div className={sectionContainer}>
      <h2 className={sectionTitle}>Our Clinical Mentors</h2>
      <MentorBioGroup>
        <div className={mentorsList}>
          {mentors.map((mentor) => (
            <article key={mentor.id} className={mentorCard}>
              <div className={mentorHeader}>
                <div className={mentorImageWrapper}>
                  <Image
                    src={mentor.image}
                    alt={`${mentor.name}, ${mentor.credentials}`}
                    width={160}
                    height={160}
                    sizes="(min-width: 1025px) 160px, 120px"
                    placeholder="blur"
                    className={mentorImage}
                  />
                </div>
                <div className={mentorInfo}>
                  <h3 className={mentorName}>{mentor.name}</h3>
                  <p className={mentorCredentials}>{mentor.credentials}</p>
                </div>
              </div>
              <div className={mentorBio}>
                <MentorBio id={`${mentor.id}-bio`} paragraphs={mentor.bio} />
              </div>
            </article>
          ))}
        </div>
      </MentorBioGroup>
    </div>
  </section>
);

export default ClinicalMentors;
