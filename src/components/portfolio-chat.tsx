import { useEffect, useRef, useState } from 'react';
import { ExternalLink, MessageCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const botUrl = 'https://vdk-viber-runtime-prod.bot.botpress.host/edge/?botId=138019d5-96b7-4e7e-bb66-4eb15c9dc67a';

export function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    launcher.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      {started && (
        <aside
          id="portfolio-chat"
          aria-label="Portfolio chat"
          hidden={!open}
          className="fixed right-4 bottom-24 z-50 flex h-[min(640px,calc(100dvh-7rem))] w-[calc(100%-2rem)] max-w-sm flex-col overflow-hidden rounded-lg border border-border bg-card shadow-elegant data-[closed=true]:hidden sm:right-6"
          data-closed={!open}
        >
          <div className="flex shrink-0 items-center justify-between border-b border-border bg-background px-4 py-2">
            <h2 className="font-display text-sm font-semibold">Chat</h2>
            <div className="flex items-center gap-1">
              <Button asChild variant="ghost" size="icon" className="h-11 w-11">
                <a href={botUrl} target="_blank" rel="noopener noreferrer" aria-label="Open chat in a new tab" title="Open chat in a new tab"><ExternalLink /></a>
              </Button>
              <Button ref={closeButton} variant="ghost" size="icon" className="h-11 w-11" onClick={close} aria-label="Close chat" title="Close chat"><X /></Button>
            </div>
          </div>
          <iframe src={botUrl} title="Botpress portfolio chatbot" className="min-h-0 w-full flex-1 border-0 bg-background" referrerPolicy="strict-origin-when-cross-origin" />
        </aside>
      )}
      <Button
        ref={launcher}
        size="icon"
        className="fixed right-4 bottom-5 z-50 h-14 w-14 rounded-full shadow-elegant sm:right-6"
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        aria-controls={started ? 'portfolio-chat' : undefined}
        title={open ? 'Close chat' : 'Open chat'}
        onClick={() => {
          if (open) close();
          else { setStarted(true); setOpen(true); }
        }}
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </Button>
    </>
  );
}