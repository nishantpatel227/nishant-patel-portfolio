export interface Study { need: string; hard: string; how: string; result: string; facts: [string, string][] }
export const studies: Record<string, Study> = {
  involeaf: {
    need: 'Small Canadian businesses need invoices, payments and reminders in one place, with sales tax that changes by province.',
    hard: 'The invoice you see while typing is worked out in the browser. The saved one is worked out on the server. They must never disagree, even by a cent.',
    how: 'One shared set of test invoices runs against both the TypeScript and the PHP calculations. If either side gives a different total, the tests fail and the release stops.',
    result: 'Version 1.0 handles GST, HST, PST and QST, repeat invoices, Stripe payments, a client portal and team roles.',
    facts: [['200+', 'automated tests'], ['4', 'Canadian sales taxes'], ['5', 'team permission policies']] },
  mcp: {
    need: 'An AI assistant can talk about a website, but it can’t reliably check one. This gives it three safe tools to do that.',
    hard: 'The first test on a real site read Elementor as version 8.4.5. No such version existed. That number belonged to a slider library packed inside the plugin.',
    how: 'It now uses the version that most of the plugin’s files share, and rejects any number newer than the latest release. If it can’t be sure, it says “not known”. It also refuses private network addresses, even after a redirect.',
    result: 'It runs on your own computer and has been tested on a live client site, where it found four plugin updates.',
    facts: [['3', 'tools for the assistant'], ['12', 'automated tests'], ['0', 'passwords needed']] },
  care: {
    need: 'WordPress, its plugins and PHP go out of date, and old versions carry known security holes.',
    hard: 'An update can break a live site. Doing them all at once is fast, but then nobody knows which one caused the problem.',
    how: 'I set the order: back up first, then update one site at a time and check that it still loads after each step. An AI agent runs those steps, scans again at the end and drafts a report for each client. Licences and decisions come to me.',
    result: 'The 14 December run finished with no known vulnerabilities left, and one item for me to handle.',
    facts: [['37', 'updates applied'], ['0', 'known vulnerabilities left'], ['3', 'client reports written']] },
  portal: {
    need: 'A client needed applications, approvals, payments and renewals in one place, run by their own team.',
    hard: 'The same person can be an applicant, an approved member, an upgraded member or a lapsed one, and has to see the right thing each time.',
    how: 'Paid Memberships Pro handles plans and Stripe payments. My custom PHP adds the approval journey, and ACF Pro lets the team change screens and emails themselves. Releases take one command and undo themselves if something fails.',
    result: 'It is on a test site with payments in test mode, checked in Chrome, Safari and Firefox.',
    facts: [['30', 'branded emails'], ['3', 'browsers tested'], ['1', 'command to release']] },
  budget: {
    need: 'A family budget that lives at home and still works on a phone.',
    hard: 'Phones lose their connection. When one sends the same entry twice, it must not be counted twice.',
    how: 'Every change carries its own receipt number. If the server has already seen that number, it skips the repeat. A service worker keeps the app opening without a connection.',
    result: 'It also reads text from scanned documents on the computer itself, and opens its weekly backup to prove that it can be restored.',
    facts: [['Offline', 'the app still opens'], ['Once', 'each entry is counted'], ['Weekly', 'backups, checked']] },
};
