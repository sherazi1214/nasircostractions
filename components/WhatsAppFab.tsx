import { getSite, whatsappLink } from '@/lib/site';

export async function WhatsAppFab() {
  const { company } = await getSite();
  return (
    <a className="wa-fab" href={whatsappLink(company.whatsappNumber, `Hello ${company.name}, I'd like to discuss a project.`)} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-4.9A9 9 0 1 1 8 19.4L3 21z" /><path d="M9 10a5 5 0 0 0 5 5l1.3-1.3a.8.8 0 0 0-.2-1.2l-1.4-.7a.8.8 0 0 0-1 .3l-.3.4A4 4 0 0 1 10.7 10.4l.4-.3a.8.8 0 0 0 .3-1L10.7 7.7a.8.8 0 0 0-1.2-.2L9 10z" fill="currentColor" stroke="none" /></svg>
    </a>
  );
}
