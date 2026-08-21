import Link from "next/link";
import { CourtMark } from "@/components/CourtMark";

export default function HomePage() {
  return (
    <main id="main">
      <section className="hero wrap">
        <div className="court-stage">
          <CourtMark className="court-svg" title="Overhead padel court" />
          <p className="court-caption">
            20 × 10. Glass, mesh, a net.
            <br />
            The sport already has a court. The industry needs a room.
          </p>
        </div>
        <div className="hero-copy">
          <h1>
            <span>Padel</span>
            <span>
              <em>Leaders</em>
            </span>
          </h1>
          <p className="line">A community for the business of padel.</p>
          <p className="lead">
            Club operators, venue owners, brands, investors, coaches who run a
            P&amp;L, tech, media. The people who make the sport a business have
            no shared room. This is that room.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-ball" href="/join">
              Ask to join
            </Link>
            <a className="btn btn-ghost" href="#who">
              Who it is for
            </a>
          </div>
        </div>
      </section>

      <hr className="net" />

      <section className="section wrap" id="who">
        <p className="section-label">01 / Who it is for</p>
        <h2>Operators, not spectators.</h2>
        <p>
          If you book a court for Friday night, this is not your club. If you
          run the place, fund it, supply it, or write the story around it, it
          is.
        </p>
        <ul className="roles">
          <li>
            <strong>Club operators</strong>
            <span>Single sites and multi-site groups. Utilisation, staff, F&amp;B.</span>
          </li>
          <li>
            <strong>Venue owners</strong>
            <span>Landlords, leisure groups, anyone with a court in the asset.</span>
          </li>
          <li>
            <strong>Brands</strong>
            <span>Kit, courts, lighting, software. Selling into a young category.</span>
          </li>
          <li>
            <strong>Investors</strong>
            <span>Capital looking at padel as an operating business, not a fad.</span>
          </li>
          <li>
            <strong>Coaches as operators</strong>
            <span>Academy owners and head pros who run a book, not only a lesson.</span>
          </li>
          <li>
            <strong>Tech and media</strong>
            <span>The tools and the writers around the court.</span>
          </li>
        </ul>
      </section>

      <section className="section wrap" id="why">
        <p className="section-label">02 / Why now</p>
        <h2>Courts are easy to announce. Harder to run.</h2>
        <p>
          The sport is professionalising. Capital is arriving. Chains are
          forming. Most of the useful conversation still sits in private chats.
        </p>
        <p>
          A shared room for the people who actually operate is overdue.
        </p>
      </section>

      <section className="section wrap" id="what">
        <p className="section-label">03 / What you get</p>
        <h2>The room is the product.</h2>
        <p>Not a magazine. Not a trade show. A place to be in, with the right people.</p>
        <div className="boxes">
          <article className="box">
            <span className="box-num">Room</span>
            <h3>The room</h3>
            <p>
              A private community of people who run this business. Slow to
              open. Easy to leave.
            </p>
          </article>
          <article className="box">
            <span className="box-num">Events</span>
            <h3>Events</h3>
            <p>
              Small gatherings. Tables, not stands. Enough time to talk, not
              enough room for a pitch deck.
            </p>
          </article>
          <article className="box">
            <span className="box-num">Intros</span>
            <h3>Introductions</h3>
            <p>
              The right two people, on purpose. Operators to capital. Brands to
              operators. No spray of names.
            </p>
          </article>
        </div>
      </section>

      <section className="join-band wrap" id="join">
        <div className="join-panel">
          <div>
            <p className="section-label">04 / Waitlist</p>
            <h2>We are opening slowly.</h2>
            <p>
              If you belong here, say who you are and what you run. First cut.
              No brochure, no membership theatre.
            </p>
          </div>
          <div className="join-actions">
            <Link className="btn btn-ball" href="/join">
              Ask to join
            </Link>
            <a className="btn btn-ghost" href="mailto:hello@padelleaders.com">
              hello@padelleaders.com
            </a>
            <p className="join-note">
              Mail link only. This site does not claim a live inbox.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
