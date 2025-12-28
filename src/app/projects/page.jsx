'use client';

import Image from 'next/image';
import Link from 'next/link';

const projects = [
  {
    title: 'Cloud Explorer',
    subtitle: 'A Unified Multi-Cloud Visibility Platform',
    image: '/cloud-explorer.png',
    description:
      'Cloud Explorer is an interactive cloud security and operations platform designed to make complex cloud environments understandable and safely actionable. It provides real-time discovery, identity and access mapping, and guided execution across user-owned cloud accounts without exposing credentials or requiring invasive agents. By combining provider-agnostic cloud introspection with a controlled execution graph and AI-assisted guidance, Cloud Explorer lets engineers and security teams explore, query, and operate their infrastructure with clarity and guardrails. The platform is built around secure, per-user isolation, auditable actions, and principle-of-least-privilege execution.  Patent pending. ',
    links: [
      {
        label: 'https://corelytics.cloud/',
        href: 'https://corelytics.cloud/',
      },
      {
        label: 'https://cloud-explorer.azurewebsites.net/',
        href: 'https://cloud-explorer.azurewebsites.net/',
      },
    ],
  },
  {
    title: 'Credential Management',
    subtitle: 'Secure Configuration & State Protection',
    image: '/vpn.png',
    description:
      'Many projects rely on locally encrypted configuration stores using Fernet and encrypted keys. This project explores a tighter, more robust solution with state protection and provider-aware targeting, designed to improve security and operational reliability across environments.',
  },
  {
    title: 'GOATSHELL',
    subtitle: 'Multi-Cloud Interface',
    image: '/clouds.png',
    description:
      'GOATSHELL enables developers and administrators to seamlessly switch between cloud providers using a single interface. It features fuzzy syntax completion, seven cloud provider trees, and a toggling UI designed for speed and efficiency.',
    links: [
      {
        label: 'View on PyPI',
        href: 'https://pypi.org/project/goatshell/',
      },
    ],
  },
  {
    title: 'GOAAT',
    subtitle: 'API Manager & Automation CLI',
    image: '/logo.png',
    description:
      'GOAAT is the underlying CLI engine that configures and manages multiple APIs through a unified interface. It serves as the automation backbone for integrating cloud platforms and enterprise tools.',
    list: ['Slack', 'JIRA', 'Jenkins', 'OCI', 'AWS'],
  },
  {
    title: 'Miscellaneous Projects',
    subtitle: 'Web & Platform Development',
    description:
      'These projects highlight expertise in full website design and deployment, including Shopify-based e-commerce solutions and a specialized dog adoption platform focused on the Chinese Crested breed.',
    subProjects: [
      {
        title: 'WKChineseCrested',
        description:
          'A dedicated website supporting a professional animal and dog adoption program focused on the Chinese Crested breed.',
      },
      {
        title: 'ShelfCrafters',
        description:
          'A Shopify-based e-commerce platform focused on custom-crafted shelving solutions.',
        image: '/shelfcrafters.png',
        link: 'https://shelfcrafters.com/',
      },
    ],
  },
];

export default function ProjectsPage() {
  return (
    <main className='max-w-7xl mx-auto px-6 py-16'>
      {/* Header */}
      <section className='mb-16 text-center'>
        <h1 className='text-4xl font-bold mb-4'>Projects</h1>
        <p className='text-muted-foreground max-w-3xl mx-auto'>
          Please continue to visit the site as many projects are under active
          development. Below are selected examples showcasing cloud engineering,
          automation, and platform design expertise.
        </p>
      </section>

      {/* Masonry Layout */}
      <section className='columns-1 md:columns-2 gap-10 space-y-10'>
        {projects.map((project, index) => (
          <div
            key={index}
            className='break-inside-avoid rounded-xl border bg-card shadow-sm hover:shadow-md transition-shadow'
          >
            {/* Image */}
            {project.image && (
              <div className='relative w-full h-56 rounded-t-xl overflow-hidden'>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className='object-cover'
                />
              </div>
            )}

            {/* Content */}
            <div className='p-6'>
              <h2 className='text-2xl font-semibold mb-1'>{project.title}</h2>
              <p className='text-sm text-muted-foreground mb-4'>
                {project.subtitle}
              </p>

              <p className='text-muted-foreground mb-4'>
                {project.description}
              </p>

              {project.list && (
                <ul className='list-disc list-inside text-muted-foreground mb-4'>
                  {project.list.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}

              {project.links && (
                <div className='flex gap-4 mb-4'>
                  {project.links.map((link, i) => (
                    <Link
                      key={i}
                      href={link.href}
                      target='_blank'
                      className='text-primary font-medium hover:underline'
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}

              {/* Sub Projects */}
              {project.subProjects && (
                <div className='mt-6 space-y-4'>
                  {project.subProjects.map((sub, i) => (
                    <div
                      key={i}
                      className='group flex flex-col gap-4 p-4 rounded-lg border bg-background transition-all hover:-translate-y-1 hover:shadow-lg'
                    >
                      {sub.image && (
                        <div className='relative h-40 w-full rounded-md overflow-hidden'>
                          <Link href={sub.link} target='_blank'>
                            <Image
                              src={sub.image}
                              alt={sub.title}
                              fill
                              className='object-cover transition-transform duration-300 group-hover:scale-105'
                            />
                          </Link>
                        </div>
                      )}

                      <div>
                        <h4 className='text-lg font-semibold group-hover:text-primary transition-colors'>
                          {sub.title}
                        </h4>
                        <p className='text-sm text-muted-foreground mt-1'>
                          {sub.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* Callout */}
      <section className='mt-24 text-center'>
        <h3 className='text-2xl font-semibold mb-2'>7 Clouds. 1 Shell.</h3>
        <p className='text-muted-foreground max-w-2xl mx-auto mb-6'>
          GOATSHELL provides a unified interface to today’s public cloud
          providers, simplifying multi-cloud workflows through a single,
          extensible shell.
        </p>
        <Link
          href='https://pypi.org/project/goatshell/'
          target='_blank'
          className='inline-flex items-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition'
        >
          View on PyPI
        </Link>
      </section>
    </main>
  );
}
