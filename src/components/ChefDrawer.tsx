import { CHEF_PROFILE, RESTAURANT_IMAGES } from '../data/restaurant';
import { EditorialImage } from './EditorialImage';
import { OverlayShell } from './OverlayShell';

interface ChefDrawerProps {
  open: boolean;
  onClose: () => void;
  onReserveCounter: () => void;
}

export function ChefDrawer({ open, onClose, onReserveCounter }: ChefDrawerProps) {
  return (
    <OverlayShell
      open={open}
      onClose={onClose}
      title={CHEF_PROFILE.name}
      subtitle={`${CHEF_PROFILE.role} · ${CHEF_PROFILE.tenure}`}
      widthClass="max-w-2xl"
    >
      <div className="flex flex-col gap-8">
        <EditorialImage
          src={RESTAURANT_IMAGES.chefPlating}
          alt="Executive chef Julian Mercer plating a seasonal course with culinary tweezers"
          aspectClass="aspect-[16/9]"
        />

        <blockquote className="py-6 border-y border-outline-variant">
          <p className="font-display italic text-[22px] leading-[32px] text-primary text-pretty">
            “{CHEF_PROFILE.quote}”
          </p>
        </blockquote>

        <div className="flex flex-col gap-4">
          {CHEF_PROFILE.bio.map((paragraph, index) => (
            <p
              key={index}
              className="font-body text-body-md text-on-surface-variant leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-4 pt-2">
          <h3 className="font-headline text-headline-md text-primary">
            Seasonal Purveyors
          </h3>
          <ul className="divide-y divide-outline-variant border-y border-outline-variant">
            {CHEF_PROFILE.purveyors.map((partner) => (
              <li
                key={partner.name}
                className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
              >
                <span className="font-title text-title-lg text-primary">
                  {partner.name}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {partner.focus}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-4">
          <h3 className="font-headline text-headline-md text-primary">
            The Chef’s Counter
          </h3>
          <p className="font-body text-body-sm text-on-surface-variant">
            Six seats overlook the white-oak hearth each evening. Guests enjoy the seasonal tasting
            menu directly from the cooks preparing each course.
          </p>
          <div>
            <button
              type="button"
              onClick={onReserveCounter}
              className="inline-flex items-center justify-center border border-primary bg-transparent text-primary px-6 py-3 uppercase font-label text-label-lg hover:bg-primary hover:text-on-primary focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reserve Chef’s Counter
            </button>
          </div>
        </div>
      </div>
    </OverlayShell>
  );
}
