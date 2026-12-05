import { Download, ExternalLink, FileText } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../../data/portfolio';
import { Dialog } from '../ui/dialog';

interface ResumeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ResumeDialog({ open, onOpenChange }: ResumeDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Resume — Sahil Bhavsar"
      description={`${PORTFOLIO_OWNER.role} · ${PORTFOLIO_OWNER.headlineRole}`}
      className="max-w-4xl"
    >
      <div className="space-y-4 text-sm text-[#171717]">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[#E5E5E5] bg-[#F5F5F5] px-4 py-3">
          <div className="flex items-center gap-2 text-xs text-[#737373]">
            <FileText className="h-4 w-4 text-[#171717] shrink-0" aria-hidden="true" />
            <span>Sahil_Bhavsar_Resume.pdf</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PORTFOLIO_OWNER.resumePdfSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-[8px] border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-1.5 text-xs font-medium text-[#171717] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EBEBEB]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open in New Tab</span>
            </a>
            <a
              href={PORTFOLIO_OWNER.resumePdfSrc}
              download="Sahil_Bhavsar_Resume.pdf"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-[8px] bg-[#171717] px-4 py-1.5 text-xs font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2E2E2E]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[8px] border border-[#E5E5E5] bg-[#F5F5F5]">
          <iframe
            src={PORTFOLIO_OWNER.resumePdfSrc}
            title="Sahil Bhavsar Resume PDF Preview"
            className="h-[62vh] w-full bg-[#FFFFFF]"
          />
        </div>
      </div>
    </Dialog>
  );
}
