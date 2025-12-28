'use client';

import {
  Star,
  Layers,
  Award,
  Briefcase,
  Clock,
  Globe,
  UserSquare,
} from 'lucide-react';
import Section from '@/components/Section';
import SkillCard from '@/components/SkillCard';
import LiveClock from '@/components/LiveClock';
import CertGallery from '@/components/CertGallery';
import {
  skills,
  techStack,
  certifications,
  achievements,
  clocks,
} from '@/data/siteData';
import Achievements from '@/components/Achievements';
import TechnologyStack from '@/components/TechnologyStack';
import Hero from '@/components/Hero';
import CareerWall from '@/components/CareerWall';
import Engineer from '@/components/Engineer';

export default function HomePage() {
  return (
    <main className='min-h-screen bg-background text-foreground'>
      {/* PROFILE / HERO */}

      <Hero />
      <Section title='About Me' icon={UserSquare}>
        <Engineer />
      </Section>

      <Section title='Core Skills' icon={Star}>
        <div className='grid gap-6 md:grid-cols-2'>
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </Section>

      <Section title='Technology Stack' icon={Layers}>
        <TechnologyStack techStack={techStack} />
      </Section>

      <Section title='Certifications' icon={Award}>
        <CertGallery certs={certifications} />
      </Section>

      <Section title='Company Achievements' icon={Briefcase}>
        <Achievements achievements={achievements} />
      </Section>

      <Section title='Career Wall' icon={Globe}>
        <CareerWall />
      </Section>

      <Section title='Global Presence' icon={Clock}>
        <div className='grid gap-6 md:grid-cols-3'>
          {clocks.map((c) => (
            <LiveClock key={c.city} {...c} />
          ))}
        </div>
      </Section>
    </main>
  );
}
