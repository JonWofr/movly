import type { Doc } from '@repo/backend/convex/_generated/dataModel';
import type { Urgency } from '@repo/domain/deadline';
import {
  Armchair,
  Bed,
  Blender,
  Car,
  CookingPot,
  Dumbbell,
  Fan,
  LampDesk,
  LampFloor,
  Monitor,
  Motorbike,
  Package,
  PlantPot,
  Refrigerator,
  Router,
  ShelvingUnit,
  Sofa,
  Truck,
  Tv,
  Utensils,
  WashingMachine,
  Waves,
  type LucideIcon,
} from 'lucide-react';

/** Colours of the time-left badge on sale and item cards. */
export const badgeColor: Record<Urgency, string> = {
  urgent: 'bg-urgent text-urgent-foreground',
  soon: 'bg-soon text-soon-foreground',
  calm: 'bg-calm text-calm-foreground',
};

/** Placeholder pictures until items have photos. */
export const itemIcon: Record<Doc<'items'>['itemType'], LucideIcon> = {
  desk: LampDesk,
  chair: Armchair,
  monitor: Monitor,
  sofa: Sofa,
  table: Utensils,
  bed: Bed,
  shelf: ShelvingUnit,
  lamp: LampFloor,
  plant: PlantPot,
  fan: Fan,
  fridge: Refrigerator,
  washer: WashingMachine,
  tv: Tv,
  router: Router,
  blender: Blender,
  cookware: CookingPot,
  surfboard: Waves,
  yoga_mat: Dumbbell,
  other: Package,
};

export const categoryTint: Record<Doc<'items'>['category'], string> = {
  furniture: 'bg-category-furniture',
  electronics: 'bg-category-electronics',
  home_appliances: 'bg-category-appliances',
  kitchen: 'bg-category-kitchen',
  household: 'bg-category-household',
  sports: 'bg-category-sports',
  other: 'bg-muted',
};

/**
 * The vehicle an item needs. Lucide's scooter is a kick scooter, so the
 * motorbike stands in for a motor scooter; it has no pickup truck either.
 */
export const transportIcon: Record<Doc<'items'>['transport'], LucideIcon> = {
  scooter: Motorbike,
  car: Car,
  pickup_truck: Truck,
};
