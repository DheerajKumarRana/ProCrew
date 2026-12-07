import fs from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";
import { PageHead } from "@/components/dash/ui";

export default async function PlaybookPage() {
  // PLAYBOOK.md is your own file in the project root, so rendering it as HTML is safe.
  const md = await fs.readFile(path.join(process.cwd(), "PLAYBOOK.md"), "utf8").catch(() => "PLAYBOOK.md not found.");
  const html = await marked.parse(md.replace(/^# .*\n/, ""));
  return (
    <>
      <PageHead title="Client acquisition playbook" desc="How to find brands, write emails that get replies, and turn replies into paid projects." />
      <article className="playbook card max-w-4xl p-6 md:p-10" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
