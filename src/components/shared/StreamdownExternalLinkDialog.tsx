import { Copy, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';
import type { LinkSafetyModalProps } from 'streamdown';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function StreamdownExternalLinkDialog({
  url,
  isOpen,
  onClose,
  onConfirm,
}: LinkSafetyModalProps) {
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Link copied!');
    } catch {
      toast.error('Could not copy link.');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ExternalLink className="size-4" />
            Open external link?
          </DialogTitle>
          <DialogDescription>
            You're about to visit an external website.
          </DialogDescription>
        </DialogHeader>

        <div className="bg-muted rounded-lg p-3 text-sm break-all">{url}</div>

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={copyLink}>
            <Copy />
            Copy link
          </Button>

          <Button onClick={onConfirm}>
            <ExternalLink />
            Open link
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
