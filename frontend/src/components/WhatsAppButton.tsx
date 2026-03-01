import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { SiWhatsapp } from 'react-icons/si';

const WHATSAPP_NUMBER = '917718932123';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hello Zahra Creation! I am interested in your handmade crochet items. Could you please help me?'
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export default function WhatsAppButton() {
  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="fixed bottom-20 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-sage shadow-bloom transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2 md:bottom-8 md:right-6"
          >
            <SiWhatsapp className="h-7 w-7 text-white" />
          </a>
        </TooltipTrigger>
        <TooltipContent
          side="left"
          className="bg-sage text-white border-sage font-montserrat text-sm"
        >
          Chat with us
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
