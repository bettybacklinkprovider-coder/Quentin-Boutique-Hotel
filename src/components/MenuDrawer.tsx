import { useEffect, useMemo, useState } from 'react';
import {
  FULL_MENU_DISHES,
  MENU_COURSES,
  RESTAURANT_INFO,
  type CourseKey,
  type DietaryTag,
  type MenuDish,
} from '../data/restaurant';
import { EditorialImage } from './EditorialImage';
import { OverlayShell } from './OverlayShell';

interface MenuDrawerProps {
  open: boolean;
  onClose: () => void;
  initialDishId?: string | null;
  onReserveClick: (experience?: 'a-la-carte' | 'tasting' | 'tasting-pairing') => void;
}

const DIETARY_FILTERS: { key: 'all' | DietaryTag; label: string }[] = [
  { key: 'all', label: 'All Dishes' },
  { key: 'GF', label: 'Gluten-Free' },
  { key: 'V', label: 'Vegetarian' },
  { key: 'DF', label: 'Dairy-Free' },
];

const DIETARY_LONG_LABEL: Record<DietaryTag, string> = {
  GF: 'Gluten-Free',
  V: 'Vegetarian',
  DF: 'Dairy-Free',
};

export function MenuDrawer({
  open,
  onClose,
  initialDishId,
  onReserveClick,
}: MenuDrawerProps) {
  const [selectedCourse, setSelectedCourse] = useState<'all' | CourseKey>('all');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | DietaryTag>('all');
  const [expandedDishId, setExpandedDishId] = useState<string | null>(initialDishId ?? null);

  useEffect(() => {
    if (open) {
      if (initialDishId) {
        setExpandedDishId(initialDishId);
        const match = FULL_MENU_DISHES.find((d) => d.id === initialDishId);
        setSelectedCourse(match ? match.course : 'all');
        setDietaryFilter('all');
      } else {
        setSelectedCourse('all');
        setDietaryFilter('all');
        setExpandedDishId(null);
      }
    }
  }, [open, initialDishId]);

  const filteredDishes = useMemo(() => {
    return FULL_MENU_DISHES.filter((dish) => {
      const courseMatches = selectedCourse === 'all' || dish.course === selectedCourse;
      const dietMatches = dietaryFilter === 'all' || dish.dietary.includes(dietaryFilter);
      return courseMatches && dietMatches;
    });
  }, [selectedCourse, dietaryFilter]);

  const selectedDish: MenuDish | undefined = useMemo(() => {
    if (!expandedDishId) return undefined;
    return FULL_MENU_DISHES.find((d) => d.id === expandedDishId);
  }, [expandedDishId]);

  return (
    <OverlayShell
      open={open}
      onClose={onClose}
      title="Seasonal Menu"
      subtitle={RESTAURANT_INFO.seasonLabel}
      widthClass="max-w-2xl"
    >
      <div className="flex flex-col gap-8">
        {/* Tasting Menu Summary */}
        <div className="border-b border-outline-variant pb-8 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
            <h3 className="font-headline text-headline-md text-primary">
              Five-Course Harvest Tasting
            </h3>
            <span className="font-mono text-mono-sm text-primary tabular-nums whitespace-nowrap shrink-0">
              ${RESTAURANT_INFO.tastingPrice} per guest
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant max-w-xl">
            Prepared nightly for the table from peak morning harvests. Optional wine pairing
            (${RESTAURANT_INFO.pairingPrice}) or botanical zero-proof pairing
            (${RESTAURANT_INFO.nonAlcoholicPairingPrice}).
          </p>
          <div>
            <button
              type="button"
              onClick={() => onReserveClick('tasting')}
              className="inline-flex items-center justify-center border border-primary bg-transparent text-primary px-6 py-3 uppercase font-label text-label-lg hover:bg-primary hover:text-on-primary focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reserve Tasting Menu
            </button>
          </div>
        </div>

        {/* Highlighted Dish Spotlight (when a dish is clicked) */}
        {selectedDish && (
          <div className="bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-5">
            {selectedDish.image && (
              <EditorialImage
                src={selectedDish.image}
                alt={selectedDish.name}
                aspectClass="aspect-[16/9]"
              />
            )}
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h4 className="font-headline text-headline-md text-primary">
                  {selectedDish.name}
                </h4>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {selectedDish.subtitle}
                </p>
              </div>
              <span className="font-mono text-mono-sm text-primary tabular-nums shrink-0 pt-1">
                ${selectedDish.price}
              </span>
            </div>

            <p className="font-body text-body-md text-on-surface leading-relaxed">
              {selectedDish.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-outline-variant">
              <div className="flex flex-col gap-1">
                <span className="font-title text-body-sm font-semibold text-primary">
                  Provenance
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {selectedDish.sourcing}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-title text-body-sm font-semibold text-primary">
                  Cellar Pairing
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {selectedDish.pairing}
                </span>
              </div>
            </div>

            {selectedDish.dietary.length > 0 && (
              <p className="font-body text-body-sm text-outline">
                {selectedDish.dietary.map((t) => DIETARY_LONG_LABEL[t]).join(' · ')}
              </p>
            )}
          </div>
        )}

        {/* Course & Dietary Filters */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-6 border-b border-outline-variant">
            <button
              type="button"
              onClick={() => setSelectedCourse('all')}
              className={`pb-3 font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b ${
                selectedCourse === 'all'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface-variant hover:text-primary'
              }`}
            >
              All Courses
            </button>
            {MENU_COURSES.map((course) => (
              <button
                key={course.key}
                type="button"
                onClick={() => setSelectedCourse(course.key)}
                className={`pb-3 font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b ${
                  selectedCourse === course.key
                    ? 'border-primary text-primary'
                    : 'border-transparent text-on-surface-variant hover:text-primary'
                }`}
              >
                {course.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {DIETARY_FILTERS.map((filter) => (
              <button
                key={filter.key}
                type="button"
                onClick={() => setDietaryFilter(filter.key)}
                className={`px-3 py-1.5 font-body text-body-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  dietaryFilter === filter.key
                    ? 'border-primary text-primary bg-surface-container-high'
                    : 'border-outline-variant text-on-surface-variant hover:border-outline hover:text-primary'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dish Listing */}
        {filteredDishes.length === 0 ? (
          <div className="py-12 text-center border-y border-outline-variant flex flex-col items-center gap-3">
            <p className="font-body text-body-md text-on-surface-variant">
              No dishes match this course and dietary combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCourse('all');
                setDietaryFilter('all');
              }}
              className="border-b border-primary pb-0.5 font-label text-label-md text-primary cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-outline-variant border-y border-outline-variant">
            {filteredDishes.map((dish) => {
              const isSelected = dish.id === expandedDishId;
              return (
                <li key={dish.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedDishId(isSelected ? null : dish.id)}
                    className={`w-full text-left py-4 px-2 -mx-2 flex items-start justify-between gap-4 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-surface-container-low'
                        : 'hover:bg-surface-container-low/60'
                    }`}
                  >
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="font-title text-title-lg text-primary">
                        {dish.name}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {dish.subtitle}
                      </span>
                      {dish.dietary.length > 0 && (
                        <span className="font-body text-body-sm text-outline">
                          {dish.dietary.map((t) => DIETARY_LONG_LABEL[t]).join(' · ')}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-mono-sm text-primary tabular-nums shrink-0 pt-0.5">
                      ${dish.price}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <p className="font-body text-body-sm text-outline">
          Menu items shift daily with market availability. Please inform our team of allergies when reserving.
        </p>
      </div>
    </OverlayShell>
  );
}
