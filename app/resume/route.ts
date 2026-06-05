import { redirect } from "next/navigation";

// Always evaluated at request time so the destination reflects the current
// RESUME_URL environment variable (set in Vercel → Project Settings → Env Vars).
// Update RESUME_URL in Vercel and redeploy, and every "Resume" link on the site
// points to the new file — no code change needed.
export const dynamic = "force-dynamic";

const FALLBACK_RESUME =
  "https://drive.google.com/file/d/1byD92hSaJ06Tlgi9uej9V9F4CCe-Yf-A/view";

export function GET() {
  const target = process.env.RESUME_URL || FALLBACK_RESUME;
  redirect(target);
}
