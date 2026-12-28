import type { Metadata } from "next";
import {
  CONTACT_EMAIL,
  IMPRINT_URL,
  LegalLink,
  LegalPage,
  LegalSection,
} from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "What data Plunderclips stores, why, who else receives it and how to have it deleted.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="2026-12-28"
      intro="You can watch, vote on and submit clips without an account. We show no ads and use no analytics or tracking cookies."
    >
      <LegalSection title="Who is responsible">
        <p>
          Plunderclips is a non-commercial fan project. Its operator is named in the{" "}
          <LegalLink href={IMPRINT_URL}>imprint</LegalLink>. For anything about your data, write to{" "}
          <LegalLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink>.
        </p>
      </LegalSection>

      <LegalSection title="Visiting the site">
        <p>
          When you open a page, our server processes your IP address, the time, the address you
          asked for and your browser&apos;s identification. It needs these to deliver the page and
          keep the site secure. The site runs on a server we rent from a hosting provider, and
          requests pass through Cloudflare, which protects the site against attacks and processes
          the same data (
          <LegalLink href="https://www.cloudflare.com/privacypolicy/">
            Cloudflare&apos;s privacy policy
          </LegalLink>
          ).
        </p>
        <p>Legal basis: our legitimate interest in a working, secure site (Art. 6(1)(f) GDPR).</p>
      </LegalSection>

      <LegalSection title="Votes, views, reports and clips without an account">
        <p>
          To allow one vote per person, count views once and stop abuse, we turn your IP address
          into a scrambled code (a salted hash). The code, not the address, is stored with your
          votes, reports and submitted clips. For view counts it is kept for six hours.
        </p>
        <p>
          If you submit a clip, we store the link, the note you add, and the clip&apos;s public
          details: title, channel name and preview image. If you submit without an account,
          Cloudflare Turnstile checks that you&apos;re not a bot. For that it receives your IP
          address and technical data about your browser (
          <LegalLink href="https://www.cloudflare.com/turnstile-privacy-policy/">
            Turnstile privacy policy
          </LegalLink>
          ).
        </p>
        <p>
          Legal basis: our legitimate interest in fair votes and protection against abuse (Art.
          6(1)(f) GDPR).
        </p>
      </LegalSection>

      <LegalSection title="Your account">
        <p>
          You sign in with Twitch, Discord, Kick or YouTube (Google). We never see your password.
          From the platform you choose, we receive and store:
        </p>
        <ul>
          <li>your name, email address, profile picture and account ID there</li>
          <li>the access tokens the platform issues for the sign-in</li>
        </ul>
        <p>
          For each session we also store your IP address and browser identification, so that
          sign-ins can be checked and ended. A session runs out after 30 days without a visit.
        </p>
        <p>
          We manage accounts with a dashboard run by Better Auth. When you sign in, link a platform
          or change your account, it receives a record of that: your name, email address, account
          ID, IP address, approximate location (city and country) and browser identification. Admins
          can also view and manage accounts through it (
          <LegalLink href="https://www.better-auth.com/legal/privacy">
            Better Auth&apos;s privacy policy
          </LegalLink>
          ).
        </p>
        <p>We also store what you do with your account:</p>
        <ul>
          <li>
            public: your creator page, channels, uploaded images, crews, public sessions and
            looking-for-crew posts
          </li>
          <li>
            visible to the people involved: chat messages, crew boards, private sessions and
            requests to join
          </li>
          <li>your votes, follows, notifications and reports</li>
        </ul>
        <p>
          Chat messages are not end-to-end encrypted, and moderators can read messages that someone
          reports. Moderation decisions are logged.
        </p>
        <p>Legal basis: providing the account you asked for (Art. 6(1)(b) GDPR).</p>
      </LegalSection>

      <LegalSection title="Signing in with YouTube">
        <p>
          Signing in with YouTube asks for read-only access to your YouTube account, meant for
          showing your channel on your creator page. We don&apos;t change anything on YouTube, sell
          this data, use it for ads or use it to train AI models. Our use of information received
          from Google APIs follows the{" "}
          <LegalLink href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </LegalLink>
          , including its Limited Use requirements. The{" "}
          <LegalLink href="https://policies.google.com/privacy">Google Privacy Policy</LegalLink>{" "}
          applies too. You can withdraw access at any time in your{" "}
          <LegalLink href="https://security.google.com/settings/security/permissions">
            Google security settings
          </LegalLink>
          .
        </p>
      </LegalSection>

      <LegalSection title="Content from other platforms">
        <p>
          Clip previews, profile pictures and chat emotes load straight from the platform they come
          from: Twitch, YouTube, Kick, Medal, TikTok, X, Discord, 7TV or BetterTTV. That platform
          sees your IP address when they load. A video player loads only after you press play. From
          then on the platform&apos;s own privacy policy applies, and it may set cookies. Some of
          these companies are based outside the EU, including in the USA.
        </p>
        <p>Images that members upload are stored with Cloudflare.</p>
        <p>
          Legal basis: our legitimate interest in showing the clips this site is about (Art. 6(1)(f)
          GDPR) and, for players, your choice to press play (Art. 6(1)(a) GDPR).
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          Our own cookies are only for signing in: they keep you signed in, protect the sign-in and
          remember which platform you used last. If you never sign in, we set none. Cloudflare may
          set a technically necessary cookie to tell people from bots.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep data">
        <p>
          Account data stays until your account is deleted. To have your account or a single clip,
          message or image deleted, write to us. Deleting an account also removes its creator page,
          messages and follows. Clips you submitted and votes you cast stay, without a link to your
          account.
        </p>
      </LegalSection>

      <LegalSection title="Your rights">
        <p>
          You can ask for a copy of your data, have it corrected or deleted, have its use
          restricted, receive it in a portable format, and object to uses based on legitimate
          interests (Art. 15 to 21 GDPR). An email to the address above is enough. You can also
          complain to a data protection authority, for example the one where you live.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
