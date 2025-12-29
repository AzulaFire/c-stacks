'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { FileText, Download } from 'lucide-react';

export default function ResumePage() {
  const [open, setOpen] = useState(false);

  function handleDownload() {
    setOpen(false);

    // Trigger download
    const link = document.createElement('a');
    link.href = '/Christopher_Stacks_Resume_Final.pdf'; // place resume.pdf in /public
    link.download = '/Christopher_Stacks_Resume_Final.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <main className='mx-auto max-w-5xl px-6 py-24'>
      {/* Header */}
      <section className='text-center mb-14'>
        <h1 className='text-4xl font-bold mb-4'>Resume</h1>
        <p className='text-muted-foreground max-w-2xl mx-auto'>
          Download a PDF copy of Christopher Stacks’ professional resume,
          including experience, certifications, and qualifications.
        </p>
      </section>

      {/* Resume Card */}
      <Card className='mx-auto max-w-3xl p-10 text-center'>
        <div className='flex justify-center mb-6'>
          <div className='rounded-full bg-muted p-4'>
            <FileText className='h-10 w-10 text-muted-foreground' />
          </div>
        </div>

        <h2 className='text-2xl font-semibold mb-2'>
          Christopher Stacks – Resume
        </h2>
        <p className='text-sm text-muted-foreground mb-8'>
          Senior DevOps Cloud Engineer • FedRAMP • RHCE • CEH
        </p>

        <Button size='lg' onClick={() => setOpen(true)}>
          <Download className='mr-2 h-4 w-4' />
          Download PDF
        </Button>
      </Card>

      {/* Confirmation Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className='max-w-md'>
          <DialogHeader>
            <DialogTitle>You are about to download a file</DialogTitle>
          </DialogHeader>

          <p className='text-sm text-muted-foreground'>
            Do you want to proceed?
          </p>

          <DialogFooter className='mt-6'>
            <Button variant='outline' onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleDownload}>Download</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
