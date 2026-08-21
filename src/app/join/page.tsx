import type { Metadata } from "next";
import { JoinForm } from "@/components/JoinForm";

export const metadata: Metadata = {
  title: "Join",
  description: "Ask to join Padel Leaders, a community for the business of padel.",
};

export default function JoinPage() {
  return (
    <main id="main" className="page-join">
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="section-label">Waitlist</p>
          <h1>
            <span>Ask to</span>
            <span>
              <em>join</em>
            </span>
          </h1>
          <p className="line">Tell us who you are and what you run.</p>
          <p className="lead">
            This form does not post to a server. It opens a mail draft to
            hello@padelleaders.com. Use that, or write the address yourself.
          </p>
        </div>
      </section>
      <hr className="net" />
      <section className="join-band wrap">
        <div className="join-panel">
          <div>
            <p className="section-label">First cut</p>
            <h2>Slow on purpose.</h2>
            <p>
              Club operators, venue owners, brands, investors, coaches as
              operators, tech, media. If that is you, write. If it is not, this
              will not be useful.
            </p>
          </div>
          <JoinForm />
        </div>
      </section>
    </main>
  );
}
