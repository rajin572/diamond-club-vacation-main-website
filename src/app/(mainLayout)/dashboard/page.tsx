import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EXPERIENCES, daysBetween, money, niceDate } from "@/components/casaNizuc/casaNizucBookingRules";
import { GKDE_BOOKING_HREF, SHABBAT_BOOKING_HREF } from "@/components/casaNizuc/casaNizucNav";
import { ContactCard, PageTitle, StatusPill, daysToGo, guestsText } from "@/components/member/MemberBlocks";
import {
  PASSOVER_2027_START,
  getMember,
  getMemberSite,
  getSampleBookings,
  getSampleRequests,
  newRequestHref,
  siteTeam,
  todayIso,
} from "@/components/member/member.data";
import { DASHBOARD_HREF } from "@/lib/member-area";
import { GUETTAWAY_PROGRAM_ID, PASSOVER_OFFERING_ID, programHref } from "@/lib/routes";
import { AllImages } from "../../../../public/images/AllImages";

const BOOKINGS_HREF = `${DASHBOARD_HREF}/bookings`;
const REQUESTS_HREF = `${DASHBOARD_HREF}/requests`;

interface Stat {
  label: string;
  value: string;
  note: string;
  href?: string;
}

/** The member's home: counts first, then the next booking, the latest requests and the usual actions. guettaways.com shows Guettaway only. */
export default async function MemberHomePage() {
  const site = await getMemberSite();
  const guettaway = site === "guettaway";
  const member = getMember(site);
  const today = todayIso();

  const upcoming = getSampleBookings(site, today)
    .filter((booking) => booking.end >= today && booking.status !== "Cancelled")
    .sort((a, b) => a.start.localeCompare(b.start));
  const next = upcoming[0];
  const toPay = upcoming.filter((booking) => booking.status === "Waiting for payment");
  const requests = getSampleRequests(site, today);
  const open = requests.filter((request) => request.status !== "Closed");
  const inProgress = open.filter((request) => request.status === "In progress").length;

  const openStat: Stat = {
    label: "Open requests",
    value: String(open.length),
    note: [inProgress && `${inProgress} in progress`, open.length - inProgress && `${open.length - inProgress} received`].filter(Boolean).join(", ") || "Nothing waiting",
    href: REQUESTS_HREF,
  };
  const stats: Stat[] = guettaway
    ? [
        openStat,
        { label: "Answered requests", value: String(requests.length - open.length), note: "See the answers in My requests", href: REQUESTS_HREF },
        { label: "Passover 2027", value: `${Math.max(0, daysBetween(today, PASSOVER_2027_START))} days`, note: `Begins the evening of ${niceDate(PASSOVER_2027_START)}` },
      ]
    : [
        { label: "Upcoming bookings", value: String(upcoming.length), note: next ? `Next on ${niceDate(next.start)}` : "No booking yet", href: BOOKINGS_HREF },
        openStat,
        {
          label: "Waiting for payment",
          value: money(toPay.reduce((sum, booking) => sum + booking.total, 0)),
          note: toPay.length ? `${toPay.length} booking${toPay.length > 1 ? "s" : ""}, our team will contact you` : "Everything is paid",
          href: BOOKINGS_HREF,
        },
      ];

  return (
    <>
      <PageTitle title={`Welcome, ${member.fullName.split(" ")[0]}`} text={guettaway ? "Your Guettaway requests at a glance." : "Your bookings and requests at a glance."} />

      <div className="dcv-acc-stats">
        {stats.map((stat) => {
          const body = (
            <>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
              <small>{stat.note}</small>
            </>
          );
          return stat.href ? (
            <Link key={stat.label} className="dcv-acc-stat" href={stat.href}>
              {body}
            </Link>
          ) : (
            <div key={stat.label} className="dcv-acc-stat">
              {body}
            </div>
          );
        })}
      </div>

      {!guettaway && next && (
        <section>
          <div className="dcv-acc-subhead">
            <h2>Next booking</h2>
            <Link className="dcv-link" href={BOOKINGS_HREF}>All bookings →</Link>
          </div>
          <Link className="dcv-acc-card dcv-acc-next" href={BOOKINGS_HREF}>
            <Image src={next.pkg === "shabbat" ? AllImages.casaNizucDiningMayim : AllImages.casaNizucDiningZait} alt="" width={180} height={120} />
            <span className="dcv-acc-next-main">
              <span className="dcv-acc-kicker">{daysToGo(today, next.start)}</span>
              <strong>{EXPERIENCES[next.pkg].name}</strong>
              <span>
                Casa Nizuc · {niceDate(next.start)} – {niceDate(next.end)} · {guestsText(next)}
              </span>
            </span>
            <span className="dcv-acc-next-side">
              <StatusPill status={next.status} />
              <strong>{money(next.total)}</strong>
            </span>
          </Link>
        </section>
      )}

      <section>
        <div className="dcv-acc-subhead">
          <h2>Latest requests</h2>
          <Link className="dcv-link" href={REQUESTS_HREF}>All requests →</Link>
        </div>
        <div className="dcv-acc-card dcv-acc-rows">
          {requests.length > 0 ? (
            requests.slice(0, 3).map((request) => (
              <Link key={request.code} href={REQUESTS_HREF}>
                <span className="dcv-acc-item-main">
                  <strong>{request.title}</strong>
                  <span>
                    {request.form} · {niceDate(request.sentOn)}
                  </span>
                </span>
                <StatusPill status={request.status} />
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ))
          ) : (
            <p className="dcv-acc-rows-empty">No requests yet. Ask us anything with the Inquire form.</p>
          )}
        </div>
      </section>

      <div className="dcv-acc-two">
        <section className="dcv-acc-card">
          <h2>Quick actions</h2>
          <div className="dcv-acc-actions">
            {guettaway ? (
              <>
                <Link className="dcv-btn" href={newRequestHref(site)}>SEND AN INQUIRY</Link>
                <Link className="dcv-btn dcv-btn--ghost" href={programHref(PASSOVER_OFFERING_ID, GUETTAWAY_PROGRAM_ID)}>EXPLORE GUETTAWAY</Link>
              </>
            ) : (
              <>
                <Link className="dcv-btn" href={SHABBAT_BOOKING_HREF}>BOOK SHABBAT</Link>
                <Link className="dcv-btn dcv-btn--ghost" href={GKDE_BOOKING_HREF}>BOOK GKDE</Link>
                <Link className="dcv-btn dcv-btn--ghost" href={newRequestHref(site)}>SEND AN INQUIRY</Link>
              </>
            )}
          </div>
        </section>
        <ContactCard title="Need help?" text={guettaway ? "The Guettaway team is happy to help." : "Our team is happy to help."} contact={siteTeam(site)} />
      </div>
    </>
  );
}
