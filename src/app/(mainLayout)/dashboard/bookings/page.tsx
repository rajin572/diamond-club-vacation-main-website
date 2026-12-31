import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GKDE_BOOKING_HREF, SHABBAT_BOOKING_HREF } from "@/components/casaNizuc/casaNizucNav";
import { BookingCard, ContactCard, EmptyState, PageTitle } from "@/components/member/MemberBlocks";
import { CASA_NIZUC_TEAM, todayIso } from "@/components/member/member.data";
import { getBookings, getMemberSite } from "@/service/MemberService/MemberServiceApi";

export const metadata: Metadata = { title: "My Bookings" };

/** Casa Nizuc Shabbat and GKDE bookings: not on guettaways.com. */
export default async function MemberBookingsPage() {
  const site = await getMemberSite();
  if (site === "guettaway") notFound();
  const today = todayIso();
  // The API sends the latest stay first; the upcoming ones start with the nearest
  const bookings = await getBookings();
  const upcoming = bookings.filter((booking) => booking.end >= today).reverse();
  const past = bookings.filter((booking) => booking.end < today);

  return (
    <>
      <PageTitle
        title="My bookings"
        text="Shabbat and Gourmet Kosher Dining (GKDE) at Casa Nizuc."
        action={
          <div className="dcv-acc-actions">
            <Link className="dcv-btn" href={SHABBAT_BOOKING_HREF}>BOOK SHABBAT</Link>
            <Link className="dcv-btn dcv-btn--ghost" href={GKDE_BOOKING_HREF}>BOOK GKDE</Link>
          </div>
        }
      />
      <section>
        <div className="dcv-acc-subhead"><h2>Upcoming</h2></div>
        <div className="dcv-acc-list">
          {upcoming.length > 0 ? (
            upcoming.map((booking, index) => <BookingCard key={booking.reference} booking={booking} open={index === 0} />)
          ) : (
            <EmptyState title="No upcoming booking" text="Your next Shabbat or GKDE booking will be listed here." />
          )}
        </div>
      </section>
      {past.length > 0 && (
        <section>
          <div className="dcv-acc-subhead"><h2>Past</h2></div>
          <div className="dcv-acc-list">
            {past.map((booking) => <BookingCard key={booking.reference} booking={booking} />)}
          </div>
        </section>
      )}
      <ContactCard title="Change or cancel a booking" text="Write to the Casa Nizuc team with your booking number." contact={CASA_NIZUC_TEAM} />
    </>
  );
}
