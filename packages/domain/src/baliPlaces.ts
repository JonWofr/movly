/**
 * Places in Bali that people can search around. Shared by every app, so web
 * and mobile suggest the same places and links between them keep working.
 */

export interface BaliPlace {
  /** Used in links, e.g. `nusa-dua`. Never change it once published. */
  id: string;
  name: string;
  /** Approximate centre of the place. */
  lat: number;
  lng: number;
}

/** Sorted by name. */
export const baliPlaces: readonly BaliPlace[] = [
  { id: 'amed', name: 'Amed', lat: -8.335, lng: 115.648 },
  { id: 'berawa', name: 'Berawa', lat: -8.66, lng: 115.141 },
  { id: 'bingin', name: 'Bingin', lat: -8.807, lng: 115.115 },
  { id: 'canggu', name: 'Canggu', lat: -8.648, lng: 115.138 },
  { id: 'denpasar', name: 'Denpasar', lat: -8.65, lng: 115.217 },
  { id: 'jimbaran', name: 'Jimbaran', lat: -8.79, lng: 115.161 },
  { id: 'kerobokan', name: 'Kerobokan', lat: -8.655, lng: 115.165 },
  { id: 'kuta', name: 'Kuta', lat: -8.718, lng: 115.169 },
  { id: 'legian', name: 'Legian', lat: -8.704, lng: 115.169 },
  { id: 'lovina', name: 'Lovina', lat: -8.159, lng: 115.026 },
  { id: 'nusa-dua', name: 'Nusa Dua', lat: -8.8, lng: 115.231 },
  { id: 'pecatu', name: 'Pecatu', lat: -8.82, lng: 115.1 },
  { id: 'penestanan', name: 'Penestanan', lat: -8.502, lng: 115.252 },
  { id: 'pererenan', name: 'Pererenan', lat: -8.636, lng: 115.122 },
  { id: 'renon', name: 'Renon', lat: -8.674, lng: 115.233 },
  { id: 'sanur', name: 'Sanur', lat: -8.688, lng: 115.262 },
  { id: 'seminyak', name: 'Seminyak', lat: -8.69, lng: 115.168 },
  { id: 'tabanan', name: 'Tabanan', lat: -8.54, lng: 115.125 },
  { id: 'ubud', name: 'Ubud', lat: -8.507, lng: 115.263 },
  { id: 'uluwatu', name: 'Uluwatu', lat: -8.829, lng: 115.085 },
  { id: 'ungasan', name: 'Ungasan', lat: -8.825, lng: 115.165 },
];
