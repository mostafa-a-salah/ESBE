import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { insertBrochureRequestSchema, type InsertBrochureRequest } from '@shared/schema';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { Download } from 'lucide-react';

interface BrochureModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  programId: string;
  programName: string;
  brochureUrl?: string;
}

export function BrochureModal({ open, onOpenChange, programId, programName, brochureUrl }: BrochureModalProps) {
  const { toast } = useToast();
  const [isDownloading, setIsDownloading] = useState(false);

  const form = useForm<InsertBrochureRequest>({
    resolver: zodResolver(insertBrochureRequestSchema),
    defaultValues: {
      programId,
      name: '',
      email: '',
      jobTitle: '',
      company: '',
    },
  });

  const submitMutation = useMutation({
    mutationFn: async (data: InsertBrochureRequest) => {
      return apiRequest('POST', '/api/brochure-requests', data);
    },
    onSuccess: () => {
      toast({
        title: 'Request Submitted',
        description: 'Your brochure download will begin shortly.',
      });
      
      // Trigger download if brochure URL exists
      if (brochureUrl) {
        setIsDownloading(true);
        setTimeout(() => {
          const link = document.createElement('a');
          link.href = brochureUrl;
          link.download = `${programName.replace(/\s+/g, '-')}-Brochure.pdf`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setIsDownloading(false);
          onOpenChange(false);
          form.reset();
        }, 1000);
      } else {
        onOpenChange(false);
        form.reset();
      }
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to submit request. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: InsertBrochureRequest) => {
    submitMutation.mutate(data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl">Download Programme Brochure</DialogTitle>
          <DialogDescription>
            Please provide your details to download the brochure for <span className="font-semibold">{programName}</span>
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} data-testid="input-name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address *</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="john.doe@company.com" {...field} data-testid="input-email" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="jobTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Job Title *</FormLabel>
                  <FormControl>
                    <Input placeholder="Senior Manager" {...field} data-testid="input-job-title" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company *</FormLabel>
                  <FormControl>
                    <Input placeholder="Acme Corporation" {...field} data-testid="input-company" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full"
              disabled={submitMutation.isPending || isDownloading}
              data-testid="button-submit-brochure"
            >
              {isDownloading ? (
                <>
                  <Download className="mr-2 h-4 w-4 animate-bounce" />
                  Downloading...
                </>
              ) : submitMutation.isPending ? (
                'Submitting...'
              ) : (
                <>
                  <Download className="mr-2 h-4 w-4" />
                  Download Brochure
                </>
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
