import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

export const metadata = {
  title: 'Profile | Christopher Stacks',
  description:
    'Professional profile of Christopher Stacks, Senior DevOps & Cloud Engineer specializing in FedRAMP, automation, and public sector cloud.',
};

export default function ProfilePage() {
  return (
    <main className='min-h-screen bg-background'>
      <section className='mx-auto max-w-5xl px-6 py-20'>
        {/* Header */}
        <header className='mb-12 flex flex-col items-center text-center'>
          <div className='relative mb-6 h-36 w-36 overflow-hidden rounded-full shadow-lg'>
            <Image
              src='/profile.png'
              alt='Christopher Stacks'
              fill
              className='object-cover'
              priority
            />
          </div>

          <h1 className='text-3xl font-semibold tracking-tight sm:text-4xl'>
            Christopher Stacks
          </h1>

          <p className='mt-3 max-w-3xl text-muted-foreground'>
            Senior DevOps Cloud Engineer @ BCU · U.S. Navy Veteran · FedRAMP ·
            RHCE · CEH
          </p>

          <p className='mt-2 text-sm text-muted-foreground'>
            Kane County, Illinois, United States
          </p>

          <div className='mt-4 flex flex-wrap justify-center gap-2'>
            <Link
              href='https://www.linkedin.com/in/stackattack'
              target='_blank'
            >
              <Badge variant='secondary'>LinkedIn</Badge>
            </Link>
            <Link href='https://www.github.com/stacksc/goat' target='_blank'>
              <Badge variant='secondary'>GitHub</Badge>
            </Link>
          </div>
        </header>

        {/* Contact Info */}
        <Card className='mb-10'>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className='space-y-2 text-muted-foreground'>
            <p>10860 Cambria Ct. Huntley, IL 60142</p>
            <p>
              Email:{' '}
              <a
                href='mailto:centerupt@gmail.com'
                className='font-medium text-primary underline underline-offset-4'
              >
                centerupt@gmail.com
              </a>
            </p>
          </CardContent>
        </Card>

        {/* Summary */}
        <Card className='mb-10'>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent className='space-y-4 text-muted-foreground leading-relaxed'>
            <p>
              As a Staff Cloud Engineer with over{' '}
              <strong>15 years of experience</strong> in cloud engineering,
              DevOps, and systems engineering, I specialize in migrating,
              automating, and managing cloud infrastructure for public sector
              and commercial clients.
            </p>

            <p>
              My certifications — spanning CompTIA, LPIC, Red Hat Certified
              System Administrator in OpenStack, and Red Hat Certified Engineer
              — reflect deep expertise across modern cloud platforms.
            </p>

            <p>
              I focus heavily on public sector cloud computing, FedRAMP
              compliance, and building custom automation solutions where
              off-the-shelf tools fall short. I’ve designed and delivered
              production systems using Python, Bash, Kubernetes, Terraform,
              Bicep, Jenkins, Concourse, and VMware SDDC across OCI, AWS, and
              Azure.
            </p>
          </CardContent>
        </Card>

        {/* Experience */}
        <Card className='mb-10'>
          <CardHeader>
            <CardTitle>Experience</CardTitle>
          </CardHeader>
          <CardContent className='space-y-8'>
            <Experience
              company='BCU'
              title='Senior Cloud Engineer'
              dates='December 2023 – Present'
              points={[
                'Led development of a Qualys server solution, modernizing task workflows and replacing Excel-based processes.',
                'Built a Python-based CLI for Azure Cloud, ADO, and Qualys resources.',
                'Designed a dynamic web interface using Flask, Dash, and Qualys API.',
              ]}
            />

            <Experience
              company='GOAAT'
              title='Application Development / Open Source'
              dates='September 2023 – Present'
              points={[
                'Developed an application providing a unified interface for multiple cloud providers.',
              ]}
            />

            <Experience
              company='VMware, Inc.'
              title='Staff Cloud Engineer'
              dates='April 2022 – September 2023'
              points={[
                'Developed Python modules using Click and Fernet to modernize VMC toolkits.',
                'Managed AWS, Kubernetes, and Terraform workflows for GovCloud.',
              ]}
            />

            <Experience
              company='Oracle'
              title='Principal / Senior Engineering Roles'
              dates='April 2015 – April 2022'
              points={[
                'Led US FedRAMP SaaS implementation for OCI.',
                'Developed CI/CD pipelines and automation for Oracle Management Cloud.',
                'Key contributor to Oracle FedRAMP accreditation efforts.',
              ]}
            />

            <Experience
              company='United Airlines'
              title='Senior Virtualization Engineer'
              dates='December 2014 – April 2015'
              points={[
                'Managed VMware infrastructure and ensured operational stability.',
              ]}
            />

            <Experience
              company='Red Hat'
              title='Senior Platform Consultant'
              dates='January 2014 – December 2014'
              points={[
                'Led Red Hat Satellite and security projects for Home Depot and Bechtel.',
              ]}
            />
          </CardContent>
        </Card>

        {/* Education & Skills */}
        <div className='grid gap-8 md:grid-cols-2'>
          <Card>
            <CardHeader>
              <CardTitle>Education</CardTitle>
            </CardHeader>
            <CardContent className='text-muted-foreground'>
              <p className='font-medium text-foreground'>
                Robert Morris College
              </p>
              <p>
                Associate Degree of Applied Science, Computer Networking
                (2002–2004)
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Skills</CardTitle>
            </CardHeader>
            <CardContent className='flex flex-wrap gap-2'>
              {['GlusterFS', 'Red Hat Cluster Suite', 'Red Hat Satellite'].map(
                (skill) => (
                  <Badge key={skill} variant='secondary'>
                    {skill}
                  </Badge>
                )
              )}
            </CardContent>
          </Card>
        </div>

        {/* Certifications & Awards */}
        <Card className='mt-10'>
          <CardHeader>
            <CardTitle>Certifications & Awards</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3 text-muted-foreground'>
            <p>BMC Certified Operator: BMC BladeLogic Server Automation 8.1</p>
            <Separator />
            <p>PDIT Excellence Award — Q4 2016</p>
            <p>Equity Awards — FY 2016 / 2017 / 2018</p>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}

/* --------------------------------
   Helper Component
--------------------------------- */

function Experience({ company, title, dates, points }) {
  return (
    <div>
      <h3 className='text-lg font-semibold text-foreground'>{company}</h3>
      <p className='text-sm text-muted-foreground'>
        {title} · {dates}
      </p>
      <ul className='mt-3 list-disc space-y-2 pl-5 text-muted-foreground'>
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  );
}
