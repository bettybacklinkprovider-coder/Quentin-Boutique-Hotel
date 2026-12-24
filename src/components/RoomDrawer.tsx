import { HOTEL_INFO, ROOM_TYPES, type RoomType } from '../data/hotel';
import { EditorialImage } from './EditorialImage';
import { OverlayShell } from './OverlayShell';

interface RoomDrawerProps {
  open: boolean;
  onClose: () => void;
  initialRoomId?: string | null;
  onBookClick: (roomId: string) => void;
}

export function RoomDrawer({
  open,
  onClose,
  initialRoomId,
  onBookClick,
}: RoomDrawerProps) {
  const room: RoomType =
    ROOM_TYPES.find((r) => r.id === initialRoomId) ?? ROOM_TYPES[1];

  return (
    <OverlayShell
      open={open}
      onClose={onClose}
      title={room.name}
      subtitle={room.subtitle}
      widthClass="max-w-2xl"
    >
      <div className="flex flex-col gap-8">
        <EditorialImage
          src={room.image}
          alt={room.name}
          aspectClass="aspect-[16/9]"
        />

        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-4 border-b border-outline-variant pb-6">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-sm text-outline uppercase tracking-wider">
              {room.bedType} · {room.sizeSqM} m² · Up to {room.maxGuests} guests
            </span>
            <h3 className="font-headline text-headline-md text-primary">
              {room.subtitle}
            </h3>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-mono text-2xl text-primary tabular-nums">
              €{room.pricePerNight}
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              / night
            </span>
          </div>
        </div>

        <p className="font-body text-body-md text-on-surface leading-relaxed">
          {room.description}
        </p>

        <div className="flex flex-col gap-4">
          <h4 className="font-title text-title-lg text-primary">Room Amenities</h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {room.features.map((feature) => (
              <li
                key={feature}
                className="p-3 bg-surface-container-low border border-outline-variant font-body text-body-sm text-on-surface-variant flex items-center gap-3"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-surface-container-low border border-outline-variant p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-title text-title-lg text-primary">Ready to experience Amsterdam?</span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Includes artisanal breakfast and flexible cancellation up to 48 hours prior.
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookClick(room.id);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center border border-primary bg-primary text-on-primary px-6 py-3 uppercase font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Book This Room
          </button>
        </div>

        <p className="font-body text-body-sm text-outline text-center">
          Check-in from {HOTEL_INFO.checkInTime} · Check-out by {HOTEL_INFO.checkOutTime}
        </p>
      </div>
    </OverlayShell>
  );
}
