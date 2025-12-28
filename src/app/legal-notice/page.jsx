import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata = {
  title: 'Legal Notice | Centerupt, Inc.',
  description:
    'Legal information, copyright, trademarks, and terms of use for Centerupt, Inc.',
};

export default function LegalNoticePage() {
  return (
    <main className='min-h-screen bg-background'>
      <section className='mx-auto max-w-4xl px-6 py-20'>
        {/* Page Header */}
        <header className='mb-12 text-center'>
          <h1 className='text-3xl font-semibold tracking-tight sm:text-4xl'>
            Legal Notice
          </h1>
          <p className='mt-4 text-muted-foreground'>
            Centerupt, Inc. — Legal Information & Disclosures
          </p>
        </header>

        {/* Legal Content */}
        <Card className='bg-card/80 backdrop-blur'>
          <CardContent className='space-y-10 p-8 leading-relaxed text-muted-foreground'>
            {/* Section 1 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                1. Copyright Notice
              </h2>
              <p>
                All content and materials on this website, including text,
                graphics, logos, button icons, images, audio clips, digital
                downloads, data compilations, and software, are the property of
                Centerupt or its content suppliers and are protected by
                international copyright laws.
              </p>
              <p className='mt-3'>
                The compilation of all content on this site is the exclusive
                property of Centerupt and protected by international copyright
                laws. All software used on this site is the property of
                Centerupt or its software suppliers and protected by
                international copyright laws.
              </p>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                2. Trademarks
              </h2>
              <p>
                Centerupt and other Centerupt graphics, logos, page headers,
                button icons, scripts, and service names are trademarks,
                registered trademarks, or trade dress of Centerupt or its
                affiliates.
              </p>
              <p className='mt-3'>
                Centerupt&apos;s trademarks and trade dress may not be used in
                connection with any product or service that is not
                Centerupt&apos;s, in any manner that is likely to cause
                confusion, or in any manner that disparages or discredits
                Centerupt.
              </p>
              <p className='mt-3'>
                All other trademarks appearing on this site are the property of
                their respective owners.
              </p>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                3. Privacy Policy
              </h2>
              <p>
                Please review our Privacy Policy to understand how we collect,
                use, and protect your personal information.
              </p>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                4. Terms of Use
              </h2>
              <p>
                By accessing and using this website, you agree to abide by our
                Terms of Use.
              </p>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                5. Disclaimer
              </h2>
              <p>
                The information provided on this website is for general
                informational purposes only. While we strive to keep the
                information up to date and correct, we make no representations
                or warranties of any kind, express or implied, about the
                completeness, accuracy, reliability, suitability, or
                availability of the information.
              </p>
              <p className='mt-3'>
                Any reliance you place on such information is strictly at your
                own risk.
              </p>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                6. Contact Information
              </h2>
              <p>
                If you have any questions or concerns regarding this Legal
                Notice, please contact us at{' '}
                <a
                  href='mailto:centerupt@gmail.com'
                  className='font-medium text-primary underline underline-offset-4'
                >
                  centerupt@gmail.com
                </a>
                .
              </p>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className='mb-3 text-lg font-semibold text-foreground'>
                7. Changes to This Legal Notice
              </h2>
              <p>
                Centerupt, Inc. reserves the right to modify or amend this Legal
                Notice at any time. Any changes will be effective immediately
                upon posting on this website.
              </p>
              <p className='mt-3'>
                Your continued use of the website after any changes are posted
                constitutes acceptance of those changes.
              </p>
            </section>

            {/* Footer Note */}
            <section className='border-t border-border pt-6 text-sm text-muted-foreground'>
              <p>
                This legal notice is not a substitute for legal advice. For
                specific legal concerns, please consult with a qualified
                attorney.
              </p>
              <p className='mt-2 italic'>
                Date of Last Update: October 14, 2023
              </p>
            </section>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
