'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  ChevronDown,
  Shield,
  Globe,
  Building2,
  Satellite,
  Landmark,
} from 'lucide-react';
import Link from 'next/link';

/**
 * Icon bullet helper
 */
function IconBullet({ icon: Icon, children }) {
  return (
    <div className='flex items-start gap-3'>
      <Icon className='mt-1 h-5 w-5 text-primary/80 shrink-0' />
      <span>{children}</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section className='relative overflow-hidden border-b border-border'>
      {/* Subtle grid background */}
      <div
        className='pointer-events-none absolute inset-0 opacity-[0.04]'
        style={{
          backgroundImage:
            'linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Hero content */}
      <div className='relative mx-auto max-w-7xl px-6 py-10'>
        <div className='grid items-center gap-16 lg:grid-cols-2'>
          {/* LEFT: Logo + Title */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Logo */}
            <div className='mb-10 flex justify-center'>
              <div className='relative h-48 w-48 sm:h-56 sm:w-56'>
                <Image
                  src='/logo.png'
                  alt='Centerupt, Inc.'
                  fill
                  priority
                  className='object-contain'
                />
              </div>
            </div>

            <h1 className='mb-6 text-4xl font-bold tracking-tight sm:text-5xl'>
              Centerupt, Inc.
            </h1>

            <p className='max-w-xl text-lg leading-relaxed text-muted-foreground'>
              Automation-first, security-driven, AI-enabled engineering for
              complex cloud and hybrid environments — built to scale, govern,
              and endure.
            </p>

            {/* CTAs */}
            <div className='mt-10 flex flex-wrap gap-4'>
              <Link href='/profile'>
                <Button size='lg'>
                  Learn More
                  <ArrowRight className='ml-2 h-4 w-4' />
                </Button>
              </Link>
              <Link href='/projects'>
                <Button size='lg' variant='outline'>
                  Engagements
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* RIGHT: Card with watermark */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          >
            <Card className='relative overflow-hidden bg-card/80 backdrop-blur'>
              {/* Watermark logo */}
              <div className='pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]'>
                <Image
                  src='/logo.png'
                  alt=''
                  width={420}
                  height={420}
                  className='object-contain'
                />
              </div>

              <div className='relative space-y-6 p-10 text-muted-foreground leading-relaxed'>
                <p>
                  Centerupt, Inc. embraces <strong>automation</strong>,{' '}
                  <strong>security</strong>, and <strong>AI</strong> to
                  streamline challenges in today’s cloud-native environments.
                  Solutions routinely span more than{' '}
                  <strong>seven cloud providers</strong>.
                </p>

                <p>
                  With over <strong>20 years of experience</strong>, leadership
                  spans mission-critical systems across the following sectors:
                </p>

                <div className='space-y-3'>
                  <IconBullet icon={Shield}>
                    US Military, National Defense & Global Satellite
                    Telecommunications
                  </IconBullet>

                  <IconBullet icon={Landmark}>
                    Public Sector Cloud — DoD, Federal & State Departments
                  </IconBullet>

                  <IconBullet icon={Building2}>
                    Commercial & Private Sector
                  </IconBullet>

                  <IconBullet icon={Globe}>
                    Telecommunications & Global Infrastructure
                  </IconBullet>

                  <IconBullet icon={Satellite}>
                    Financial District & On-Premise Automation
                  </IconBullet>
                </div>

                <p className='pt-4 font-medium text-foreground'>
                  Chief Architect:{' '}
                  <span className='font-semibold'>Christopher Stacks</span>
                </p>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className='mt-20 flex justify-center'
        >
          <div className='flex flex-col items-center gap-2 text-muted-foreground'>
            <span className='text-xs uppercase tracking-wide'>Scroll</span>
            <ChevronDown className='h-5 w-5 animate-bounce' />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
