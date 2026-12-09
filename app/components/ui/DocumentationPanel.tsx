import * as Dialog from '@radix-ui/react-dialog';
import { ExternalLink, X } from 'lucide-react';
import { DevWeaverLogo } from '~/components/ui/DevWeaverLogo';

const REPOSITORY_URL = 'https://github.com/getmoddevice/bolt.diy';

interface DocumentationPanelProps {
  open: boolean;
  onClose: () => void;
}

export function DocumentationPanel({ open, onClose }: DocumentationPanelProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[1000] bg-black/40 backdrop-blur-md transition-opacity data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-[1001] flex w-full flex-col border-l border-bolt-elements-borderColor bg-bolt-elements-background-depth-1 text-bolt-elements-textPrimary shadow-2xl outline-none sm:inset-y-3 sm:right-3 sm:w-[min(780px,75vw)] sm:rounded-xl sm:border">
          <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-bolt-elements-borderColor px-5 sm:px-7">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bolt-elements-background-depth-3 text-bolt-elements-item-contentAccent">
                <div className="i-ph:book-open-text h-5 w-5" />
              </div>
              <div className="min-w-0">
                <Dialog.Title className="truncate text-sm font-semibold">DevWeaver AI Manual</Dialog.Title>
                <Dialog.Description className="truncate text-xs text-bolt-elements-textSecondary">
                  Weave Full-Stack Web &amp; Mobile Apps Instantly with Free AI Models
                </Dialog.Description>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={REPOSITORY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-bolt-elements-borderColor px-3 py-2 text-xs font-medium text-bolt-elements-textSecondary transition-colors hover:bg-bolt-elements-background-depth-2 hover:text-bolt-elements-textPrimary"
              >
                <ExternalLink className="h-4 w-4" />
                <span className="hidden sm:inline">Official Repository</span>
              </a>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close documentation"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-bolt-elements-textSecondary transition-colors hover:bg-bolt-elements-background-depth-2 hover:text-bolt-elements-textPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                >
                  <X className="h-5 w-5" />
                </button>
              </Dialog.Close>
            </div>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto modern-scrollbar p-6 sm:p-8 space-y-6">
            <div className="rounded-xl border border-bolt-elements-borderColor bg-bolt-elements-background-depth-2 p-5 space-y-3">
              <DevWeaverLogo size="md" />
              <p className="text-sm text-bolt-elements-textSecondary">
                Weave Full-Stack Web &amp; Mobile Apps Instantly with Free AI Models. Built and maintained by{' '}
                <span className="font-medium text-bolt-elements-textPrimary">GETMODDEVICE — Md Jubair</span>.
              </p>
            </div>

            <div className="space-y-4">
              <section className="rounded-xl border border-bolt-elements-borderColor bg-bolt-elements-background-depth-2 p-5 space-y-2">
                <h3 className="text-sm font-semibold text-bolt-elements-textPrimary">1. Prioritized Free AI Models</h3>
                <p className="text-sm text-bolt-elements-textSecondary">
                  Google Gemini, Groq, and OpenRouter (Free Models Router) are enabled by default at the top of the
                  provider list. Select a provider in the composer, click the API key icon to paste your free key, and
                  start building immediately.
                </p>
              </section>

              <section className="rounded-xl border border-bolt-elements-borderColor bg-bolt-elements-background-depth-2 p-5 space-y-2">
                <h3 className="text-sm font-semibold text-bolt-elements-textPrimary">2. In-Browser Workbench</h3>
                <p className="text-sm text-bolt-elements-textSecondary">
                  Edit generated files in the integrated code editor, inspect live diffs, run commands in DevWeaver
                  Terminal, and preview web or Expo mobile apps directly in the browser.
                </p>
              </section>

              <section className="rounded-xl border border-bolt-elements-borderColor bg-bolt-elements-background-depth-2 p-5 space-y-2">
                <h3 className="text-sm font-semibold text-bolt-elements-textPrimary">3. Deploy &amp; Git Workflows</h3>
                <p className="text-sm text-bolt-elements-textSecondary">
                  Connect GitHub, GitLab, Supabase, Netlify, or Vercel under Settings → Connectors to import repositories,
                  manage databases, and deploy apps directly from DevWeaver AI.
                </p>
              </section>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
