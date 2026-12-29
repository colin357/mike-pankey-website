import { mike, branch, abs } from '../lib/site';
import { inSection, sections, href } from '../lib/docs';
export const GET = async () => {
  let t = `# Mike Pankey, Fairway Spokane\n\n> ${mike.name} (NMLS #${mike.nmls}) is a retirement mortgage specialist and the producing branch manager of ${branch.company} (NMLS #${branch.companyNmls}) in Spokane, Washington. He is licensed in Washington, Idaho, Oregon and Montana and handles reverse mortgages, purchase loans and refinances.\n\nPhone: ${mike.phone}\nEmail: ${mike.email}\nOffice: ${branch.street}, ${branch.city}, ${branch.region} ${branch.zip}\n`;
  for (const [id, name] of Object.entries(sections)) {
    t += `\n## ${name}\n\n`;
    for (const d of await inSection(id)) t += `- [${d.data.nav}](${abs(href(d.id))}): ${d.data.answer}\n`;
  }
  t += `\n## About\n\n- [About Mike](${abs('/about/')})\n- [Contact](${abs('/contact/')})\n- [Licenses and disclosures](${abs('/disclosures/')})\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
