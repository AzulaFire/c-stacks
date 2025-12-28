import { Card, CardContent } from '@/components/ui/card';

export const metadata = {
  title: 'Privacy Policy | Centerupt, Inc.',
  description:
    'Privacy Policy for Centerupt, Inc. outlining data collection, usage, and protection practices.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className='min-h-screen bg-background'>
      <section className='mx-auto max-w-4xl px-6 py-20'>
        {/* Page Header */}
        <header className='mb-12 text-center'>
          <h1 className='text-3xl font-semibold tracking-tight sm:text-4xl'>
            Privacy Policy
          </h1>
          <p className='mt-4 text-muted-foreground'>
            How Centerupt, Inc. collects, uses, and protects your information
          </p>
          <p className='mt-2 text-sm text-muted-foreground'>
            Effective Date: October 7, 2023
          </p>
        </header>

        {/* Policy Content */}
        <Card className='bg-card/80 backdrop-blur'>
          <CardContent className='space-y-10 p-8 leading-relaxed text-muted-foreground'>
            {/* Section 1 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                1. Information We Collect
              </h2>
              <p>We may collect and process the following data about you:</p>
              <ul className='mt-3 list-disc space-y-2 pl-5'>
                <li>
                  <strong>Personal information:</strong> Name, email address,
                  and other contact details you voluntarily provide.
                </li>
                <li>
                  <strong>Usage information:</strong> Information about how you
                  use our website, including pages visited and actions taken.
                </li>
                <li>
                  <strong>Device information:</strong> Information such as IP
                  address, browser type, and operating system.
                </li>
              </ul>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                2. How We Use Your Information
              </h2>
              <p>We may use your information for the following purposes:</p>
              <ul className='mt-3 list-disc space-y-2 pl-5'>
                <li>To provide and maintain our website.</li>
                <li>
                  To communicate with you, respond to inquiries, and send
                  updates.
                </li>
                <li>
                  To analyze and improve website performance and user
                  experience.
                </li>
                <li>To comply with legal and regulatory obligations.</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                3. Information Sharing
              </h2>
              <p>
                We do not sell, trade, or otherwise transfer your personal
                information to outside parties.
              </p>
              <p className='mt-3'>
                We may share information with trusted third parties who assist
                us in operating our website, provided they agree to keep this
                information confidential.
              </p>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                4. Cookies
              </h2>
              <p>
                We use cookies to enhance your browsing experience and improve
                site functionality.
              </p>
              <p className='mt-3'>
                You may choose to disable cookies through your browser settings;
                however, some parts of the website may not function properly as
                a result.
              </p>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                5. Your Choices
              </h2>
              <p>
                You may opt out of receiving emails from us by following the
                unsubscribe instructions included in our communications.
              </p>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                6. Data Security
              </h2>
              <p>
                We implement reasonable security measures to protect your
                personal information. However, no method of transmission over
                the internet or electronic storage is completely secure.
              </p>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                7. Changes to This Privacy Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time to reflect
                changes in our practices or for legal, regulatory, or
                operational reasons.
              </p>
              <p className='mt-3'>
                Any updates will be posted on this page with a revised effective
                date.
              </p>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                8. Contact Us
              </h2>
              <p>
                If you have any questions or concerns regarding this Privacy
                Policy, please contact us at{' '}
                <a
                  href='mailto:centerupt@gmail.com'
                  className='font-medium text-primary underline underline-offset-4'
                >
                  centerupt@gmail.com
                </a>
                .
              </p>
            </section>

            {/* Footer Note */}
            <section className='border-t border-border pt-6 text-sm text-muted-foreground'>
              <p>
                This Privacy Policy applies solely to information collected
                through this website.
              </p>
            </section>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
