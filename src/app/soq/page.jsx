import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export const metadata = {
  title: 'Statement of Qualifications | Christopher Stacks',
  description:
    'Statement of Qualifications for Christopher Stacks, Staff Cloud Engineer specializing in FedRAMP, automation, and open-source cloud platforms.',
};

export default function SOQPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto max-w-5xl px-6 py-20">
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Statement of Qualifications
          </h1>

          <p className="mt-4 text-muted-foreground">
            Name: <span className="font-medium text-foreground">Chris Stacks</span>
          </p>
          <p className="text-muted-foreground">
            Title:{' '}
            <span className="font-medium text-foreground">
              Staff Cloud Engineer
            </span>
          </p>
        </header>

        {/* Background */}
        <Card className="mb-10">
          <CardHeader>
            <CardTitle>1. Background</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Christopher Stacks is a Staff Cloud Engineer focused on engaging
              customers to solve strategic technology and business challenges
              through open-source technologies, practices, and principles. He
              brings extensive experience across both technical and business
              domains, leveraging strong consulting capabilities to deliver
              measurable value.
            </p>

            <p>
              He has served as a Red Hat Certified Engineer (RHCE) administering
              RHEL 6.x and 7.x systems across public cloud, financial, trading,
              and telecommunications environments. He also holds experience as
              a Red Hat Certified Virtualization Administrator (RHCVA),
              administering medium-sized RHEV 3.0 environments within
              production trading systems.
            </p>

            <p>
              In addition to systems engineering expertise, Christopher
              possesses strong software development skills across multiple
              programming languages, enabling advanced automation and
              infrastructure optimization. He maintains a proven record of
              delivering high-quality projects on time and aligned with client
              expectations.
            </p>

            <p>
              His hands-on experience includes Infrastructure-as-Code, Python,
              Ansible, Perl, Bash, CI/CD pipelines, Jenkins, Puppet, Chef, and
              enterprise security controls.
            </p>
          </CardContent>
        </Card>

        {/* Key Projects */}
        <Card className="mb-10">
          <CardHeader>
            <CardTitle>Key Project Highlights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-10">
            {/* Project 1 */}
            <ProjectBlock
              title="Public Cloud Computing Environment (FedRAMP Program)"
              points={[
                'Designed and implemented ILOM firmware patching procedures for 35,000+ systems.',
                'Developed and managed monthly patching procedures for Oracle US Gov / DoD Public Cloud.',
                'Utilized JIRA API for change management and cross-team integration.',
                'Led OpenSCAP remediation and security control management using Ansible playbooks.',
                'Managed software deployment and WebLogic server operations.',
              ]}
              tech={[
                'OPC',
                'OCI-C',
                'OCI',
                'Python',
                'Bash',
                'Ansible',
                'JIRA',
                'OMC',
                'WebLogic',
              ]}
            />

            <Separator />

            {/* Project 2 */}
            <ProjectBlock
              title="Financial Trading Environment (Senior Linux Engineer)"
              points={[
                'Designed and implemented a redundant RHEV 3.0 internal infrastructure.',
                'Configured eight hypervisors and two management servers using Red Hat Cluster Suite.',
                'Implemented backup and recovery using Acronis.',
                'Managed enterprise storage using NetApp FAS2240 with iSCSI-based connections.',
              ]}
              tech={[
                'RHEV 3.0',
                'RHCS',
                'Acronis',
                'iSCSI',
                'Load Balancing',
                'NetApp',
              ]}
            />

            <Separator />

            {/* Project 3 */}
            <ProjectBlock
              title="Aerospace Environment (LDAP Single Sign-On Solution)"
              points={[
                'Gathered environmental data across 800 RHEL-based Linux systems.',
                'Designed and deployed automated managed file solutions for RHEL 5.5 and 6.0.',
                'Conducted weekly stakeholder meetings to guide LDAP implementation.',
              ]}
              tech={['OpenLDAP', 'PAM', 'SSL', 'Bash', 'SELinux']}
            />

            <Separator />

            {/* Project 4 */}
            <ProjectBlock
              title="Financial Institution (Spacewalk & Cobbler Management)"
              points={[
                'Created and managed base channels and configuration files for Spacewalk and Cobbler.',
                'Automated RHEL deployments and virtual machine builds.',
                'Built custom RPMs and managed local yum repositories.',
                'Utilized Spacewalk API for advanced automation.',
              ]}
              tech={[
                'Cobbler',
                'Spacewalk',
                'Kickstart',
                'Yum',
                'RPM',
              ]}
            />
          </CardContent>
        </Card>

        {/* Professional Background */}
        <Card>
          <CardHeader>
            <CardTitle>2. Professional Background</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground leading-relaxed space-y-4">
            <p>
              Throughout his career, Christopher Stacks has served in a variety
              of roles as a trusted problem solver. Prior to joining VMware, he
              was employed by Oracle, where he earned three promotions and led
              critical engineering initiatives.
            </p>

            <p>
              He has also served as a primary on-site platform consultant for
              Red Hat and led engineering efforts across financial institutions,
              trading environments, and aerospace organizations.
            </p>

            <p>
              Christopher graduated with honors from Robert Morris College with
              a 4.0 GPA and continues to expand his expertise through ongoing
              certification efforts in networking and Red Hat-based
              technologies.
            </p>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}

/* --------------------------------
   Helper Components
--------------------------------- */

function ProjectBlock({ title, points, tech }) {
  return (
    <div>
      <h3 className="mb-3 text-lg font-semibold text-foreground">
        {title}
      </h3>

      <ul className="mb-4 list-disc space-y-2 pl-5 text-muted-foreground">
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {tech.map((t) => (
          <Badge key={t} variant="secondary">
            {t}
          </Badge>
        ))}
      </div>
    </div>
  );
}
