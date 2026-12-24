import {
  siClaude, siClaudecode, siCss, siGit, siGithub, siNodedotjs, siHtml5, siModelcontextprotocol, siReact, siShopify, siElementor, siGithubactions, siGoogleappsscript, siGooglesheets, siHostinger, siInertia, siJavascript, siLaravel, siMysql, siPhp, siPwa, siPython, siSqlite, siStripe, siSwift, siTailwindcss, siTypescript, siVercel, siVite, siVitest, siVuedotjs, siWordpress,
} from 'simple-icons';

type Icon = { path: string };
// Technology name -> simple-icons export. Names without an icon show as text only.
const icons: Record<string, Icon> = {
  GitHub: siGithub, 'Node.js': siNodedotjs, Claude: siClaude, 'Claude Code': siClaudecode, CSS: siCss, Git: siGit, HTML: siHtml5, MCP: siModelcontextprotocol, React: siReact, Shopify: siShopify,
  Vue: siVuedotjs, TypeScript: siTypescript, 'Tailwind CSS': siTailwindcss, Inertia: siInertia, Laravel: siLaravel, PHP: siPhp,
  Stripe: siStripe, MySQL: siMysql, 'GitHub Actions': siGithubactions, WordPress: siWordpress, Elementor: siElementor,
  JavaScript: siJavascript, Python: siPython, SQLite: siSqlite, Swift: siSwift, Vercel: siVercel, 'Apps Script': siGoogleappsscript,
  'Google Sheets': siGooglesheets, Hostinger: siHostinger, Vite: siVite, Vitest: siVitest, PWA: siPwa,
};
export const iconFor = (name: string) => icons[name] as Icon | undefined;

export type Part = 'AI' | 'Front end' | 'Back end' | 'Data' | 'Services' | 'Testing' | 'Delivery';
export interface Project {
  id: string; name: string; text: string; image?: string; visual?: 'journey' | 'scan' | 'language' | 'agent' | 'mcp'; link?: string; repo?: string; status: string;
  stack: [Part, string[]][];
}

export const projects: Project[] = [
  { id: 'involeaf', name: 'InvoLeaf', status: 'My product, version 1.0', image: 'involeaf-editor.webp',
    text: 'Invoicing for freelancers and small Canadian businesses, with sales taxes, a client portal and recurring billing.',
    stack: [['Front end', ['Vue', 'TypeScript', 'Inertia', 'Tailwind CSS', 'Vite']], ['Back end', ['Laravel', 'PHP']], ['Data', ['MySQL']], ['Services', ['Stripe']], ['Testing', ['Pest', 'Playwright', 'Vitest']], ['Delivery', ['GitHub Actions', 'Hostinger']], ['AI', ['Claude Code']]] },
  { id: 'portal', name: 'Membership portal', status: 'Client work, on a test site', visual: 'journey',
    text: 'People apply, get approved, upgrade, renew and cancel. The client’s team edits events, wording and 30 emails without a developer.',
    stack: [['Front end', ['Elementor']], ['Back end', ['WordPress', 'PHP', 'ACF Pro', 'Paid Memberships Pro']], ['Services', ['Stripe']]] },
  { id: 'mcp', name: 'WordPress care MCP server', status: 'Built December 2026', visual: 'mcp', repo: 'nishantpatel227/wordpress-care-mcp',
    text: 'A TypeScript server with three tools to check WordPress sites, compare them and write a client report. It changes nothing on the site.',
    stack: [['Back end', ['TypeScript', 'Node.js']], ['AI', ['MCP', 'Claude Code']]] },
  { id: 'budget', name: 'Family budget app', status: 'Private app', visual: 'scan',
    text: 'A home budget that keeps working offline, reads text from scanned documents and checks its own weekly backups.',
    stack: [['Front end', ['JavaScript', 'PWA']], ['Back end', ['Python', 'PHP', 'Swift']], ['Data', ['SQLite']]] },
  { id: 'care', name: 'Website care routine', status: 'In use on the sites I manage', visual: 'agent',
    text: 'My routine for backing up, updating, testing and scanning client sites, run with an AI agent. In December it applied 37 updates.',
    stack: [['Back end', ['WordPress', 'PHP']], ['Delivery', ['Hostinger']], ['AI', ['Claude', 'AI agents']]] },
  { id: 'laperle', name: 'La Perle Pharmacy', status: 'Live website', image: 'laperle.webp', link: 'laperlepharmacy.ca',
    text: 'Patients call or transfer a prescription in one tap.',
    stack: [['Front end', ['Elementor']], ['Back end', ['WordPress', 'PHP']], ['Delivery', ['LiteSpeed', 'Hostinger']]] },
  { id: 'akshar', name: 'Akshar Towing', status: 'Live website', image: 'akshar.webp', link: 'akshartowing.com',
    text: 'Built around one action: calling for a tow from any screen.',
    stack: [['Front end', ['Elementor']], ['Back end', ['WordPress', 'PHP']], ['Delivery', ['LiteSpeed', 'Hostinger']]] },
  { id: 'invite', name: 'Two-language wedding invite', status: 'Private project', visual: 'language',
    text: 'Switches between Gujarati and English, counts down to the day and saves replies to a private Google Sheet.',
    stack: [['Front end', ['JavaScript']], ['Services', ['Apps Script', 'Google Sheets']], ['Delivery', ['Vercel']]] },
];

export const techOf = (p: Project) => p.stack.flatMap(([, t]) => t);

export const layers = [
  { id: 'ui', name: 'Interface', tech: ['Vue', 'TypeScript', 'Inertia', 'Tailwind CSS'], text: 'What people use. The invoice preview updates as they type, and shared tests prove it adds up the same as the server.' },
  { id: 'app', name: 'Application', tech: ['Laravel', 'PHP'], text: 'The rules. Taxes, team permissions, queued emails and invoices that repeat on a schedule. The code shown is shortened from the app.' },
  { id: 'pay', name: 'Payments', tech: ['Stripe'], text: 'The money. Every payment message is checked against a secret signature before an invoice is marked paid.' },
  { id: 'data', name: 'Data', tech: ['MySQL'], text: 'The record. Teams, clients, invoices and payments, kept separate for each business.' },
  { id: 'ship', name: 'Delivery', tech: ['GitHub Actions', 'Playwright', 'Vitest'], text: 'The safety net. 200+ automated tests run first. Only then does a release back up the database and go out.' },
] as const;
