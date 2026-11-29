import { DetailHero, RoomCard, SectionTitle, SubNav, Wrap } from "@/components/shared/design";
import { BookRoomButton, ResortDetailView } from "@/components/resorts";
import type { ResortDetailItem } from "@/components/resorts/resorts.types";
import { CASA_NIZUC_DATA } from "@/data/resorts/casa-nizuc.data";
import { BLUE_DATA } from "@/data/programs/blue.data";
import { CASA_NIZUC_PAGE } from "@/data/pages/casa-nizuc-year-round.data";
import { BOOK_STAY_HREF, CASA_NIZUC_ROOMS_HREF, CASA_NIZUC_SUB_NAV, casaNizucRoomHref } from "./casaNizucNav";

/**
 * The rooms come from Passover → Diamond Blue → Casa Nizuc (`casa-nizuc.data.ts`): the year-round pages show them on this site, and only
 * the "Book" buttons open Marriott (client 2026-11-23). The year-round pages change a few things the Passover pages keep as they are
 * (client 2026-11-25): the Deluxe rooms are named with their view, and paid internet is not mentioned.
 */
const DELUXE_TITLE = "Deluxe Room Ocean View or Partial Ocean View";

/** The two Deluxe rooms of the year-round page share one title and differ by their beds (client 2026-11-29). */
const YEAR_ROUND_DELUXE: Record<string, { title: string; subtitle: string }> = {
  "deluxe-1-king-partial-ocean-view": { title: DELUXE_TITLE, subtitle: "1 King · Balcony" },
  "deluxe-2-double-partial-ocean-view": { title: DELUXE_TITLE, subtitle: "2 Double · Balcony" },
};

const PAID_INTERNET = /wireless internet access \(charges apply\)/i;

function yearRoundRoom(room: ResortDetailItem): ResortDetailItem {
  return {
    ...room,
    ...YEAR_ROUND_DELUXE[room.id],
    description: room.description
      .split(", ")
      .filter((part) => !PAID_INTERNET.test(part))
      .join(", "),
    groups: room.groups?.map((group) => ({ ...group, items: group.items.filter((item) => !PAID_INTERNET.test(item)) })),
  };
}

/** The Passover data has four Deluxe rooms (two views, two bed types); the year-round page shows the two bed types once each. */
const HIDDEN_YEAR_ROUND = new Set(["deluxe-1-king-ocean-view", "deluxe-2-double-ocean-view"]);

const ROOMS = {
  ...CASA_NIZUC_DATA.rooms,
  items: CASA_NIZUC_DATA.rooms.items.filter((room) => !HIDDEN_YEAR_ROUND.has(room.id)).map(yearRoundRoom),
};

export function getCasaNizucRoom(roomId: string): ResortDetailItem | undefined {
  return ROOMS.items.find((room) => room.id === roomId);
}

export const CASA_NIZUC_ROOM_IDS = ROOMS.items.map((room) => room.id);

/** /casa-nizuc/rooms: every room and suite, each with its details page and its own "Book this room" button. */
export function CasaNizucRoomsPage() {
  return (
    <>
      <DetailHero
        image={CASA_NIZUC_PAGE.hero.image}
        imagePosition="center 40%"
        kicker="Casa Nizuc Resort & Spa"
        title={ROOMS.title}
        actions={<BookRoomButton href={BOOK_STAY_HREF} label="Book your stay" />}
      />
      <SubNav items={CASA_NIZUC_SUB_NAV} label="Casa Nizuc sections" />

      <Wrap id="rooms" className="dcv-wrap--stack">
        {/* No description beside the heading (client 2026-11-25). */}
        <SectionTitle title={ROOMS.title} />
        <div className="dcv-roomlist">
          {ROOMS.items.map((room) => (
            <RoomCard
              key={room.id}
              image={room.image}
              alt={room.title}
              title={room.title}
              meta={room.subtitle}
              href={casaNizucRoomHref(room.id)}
              action={<BookRoomButton href={BOOK_STAY_HREF} title={room.title} />}
            />
          ))}
        </div>
      </Wrap>
    </>
  );
}

/** /casa-nizuc/rooms/[room]: the Passover room page layout with the year-round tab bar, a way back to the rooms and a booking button. */
export function CasaNizucRoomPage({ room }: { room: ResortDetailItem }) {
  return (
    <ResortDetailView
      offeringId={BLUE_DATA.offeringId}
      programId={CASA_NIZUC_DATA.programId}
      data={CASA_NIZUC_DATA}
      item={room}
      kind="room"
      navItems={CASA_NIZUC_SUB_NAV}
      back={{ href: CASA_NIZUC_ROOMS_HREF, label: "All Rooms" }}
      heroActions={<BookRoomButton href={BOOK_STAY_HREF} title={room.title} />}
    />
  );
}
