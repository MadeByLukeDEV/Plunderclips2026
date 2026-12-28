import type { Metadata } from "next";
import Link from "next/link";
import {
  CONTACT_EMAIL,
  IMPRINT_URL,
  LegalLink,
  LegalPage,
  LegalSection,
} from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The rules for submitting clips, creator pages, crews and chat on Plunderclips.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      updated="2026-12-28"
      intro="Plunderclips is a free, unofficial fan site for Sea of Thieves clips. These are the rules for using it."
    >
      <LegalSection title="Who runs the site">
        <p>
          The operator is named in the <LegalLink href={IMPRINT_URL}>imprint</LegalLink> and can be
          reached at <LegalLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink>.
          Plunderclips is not endorsed by or affiliated with Rare Ltd. or Microsoft.
        </p>
      </LegalSection>

      <LegalSection title="Clips">
        <ul>
          <li>Submit only Sea of Thieves clips, using the link to the original post.</li>
          <li>Don&apos;t submit re-uploads of someone else&apos;s clip.</li>
          <li>
            Clips stay on the platform they were posted to and belong to their creators. We link to
            them and embed that platform&apos;s player.
          </li>
          <li>Moderators review submissions and may decline, tag, feature or remove any clip.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Your account and what you post">
        <ul>
          <li>You must be old enough to use the platform you sign in with, under its own rules.</li>
          <li>Use your own name and channels. Don&apos;t pose as someone else.</li>
          <li>
            Upload only images you have the right to use. You keep your rights and allow us to show
            what you post on this site for as long as it is up.
          </li>
          <li>
            No harassment, hate, threats, sexual content, spam, scams, malware or anything illegal,
            in chat or anywhere else.
          </li>
          <li>Don&apos;t manipulate votes or views, or try to get around limits and bans.</li>
        </ul>
        <p>
          We may remove content that breaks these rules, and suspend or ban the account behind it.
          If you think we got it wrong, write to us.
        </p>
      </LegalSection>

      <LegalSection title="Reporting and removal">
        <p>
          Use the report button on a clip, creator page or message. If you made a clip and
          don&apos;t want it listed here, or something infringes your rights, email us the link and
          we&apos;ll look into it.
        </p>
      </LegalSection>

      <LegalSection title="No guarantees">
        <p>
          The site is run by volunteers and free to use. It may change, break or go offline, and
          content on other platforms is outside our control. Nothing here limits liability that the
          law doesn&apos;t allow us to limit, or your rights as a consumer.
        </p>
      </LegalSection>

      <LegalSection title="Privacy and changes">
        <p>
          The{" "}
          <Link href="/privacy" className="text-headline underline underline-offset-4">
            privacy policy
          </Link>{" "}
          explains what data we store. If these terms change, the new version appears here with a
          new date.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
