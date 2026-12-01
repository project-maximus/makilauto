import type { Credential, Review } from "./types";

/**
 * Credentials. Every entry is unconfirmed until the client supplies the
 * licence or certificate number and the issuing body. Nothing here is invented:
 * each card states what we still need rather than claiming anything.
 */
export const credentials: Credential[] = [
  {
    id: "inspection-station",
    name: "Motor Vehicle Inspection Station licence",
    issuer: "Ontario Ministry of Transportation",
    scope: "Safety Standards Certificates",
    status: "tbc",
  },
  {
    id: "technician-trades",
    name: "Technician trade certificates",
    issuer: "Skilled Trades Ontario",
    scope: "Automotive service and collision repair",
    status: "tbc",
  },
  {
    id: "calibration-equipment",
    name: "ADAS calibration equipment",
    issuer: "Equipment manufacturer",
    scope: "Static and dynamic camera calibration",
    status: "tbc",
  },
  {
    id: "alignment-rack",
    name: "Wheel alignment equipment",
    issuer: "Equipment manufacturer",
    scope: "Four-wheel measurement and adjustment",
    status: "tbc",
  },
  {
    id: "hv-training",
    name: "High-voltage training",
    issuer: "Training provider",
    scope: "Hybrid and electric vehicle service",
    status: "tbc",
  },
  {
    id: "paint-system",
    name: "Refinish system",
    issuer: "Paint manufacturer",
    scope: "Colour matching and refinishing",
    status: "tbc",
  },
];

/**
 * Reviews. Deliberately empty.
 * Real, attributed reviews only — nothing goes in here that a visitor
 * cannot verify on the Google Business Profile.
 */
export const reviews: Review[] = [];

/** The numbered shop grid. Replace each entry with a real photograph. */
export const shopPhotos: { id: string; caption: string }[] = [
  { id: "01", caption: "Photo: the shop front on Markham Rd" },
  { id: "02", caption: "Photo: the collision bay with a vehicle stripped down" },
  { id: "03", caption: "Photo: the wheel alignment rack in use" },
  { id: "04", caption: "Photo: calibration target boards set up in front of a vehicle" },
  { id: "05", caption: "Photo: the scan tool screen during a pre-scan" },
  { id: "06", caption: "Photo: the paint booth" },
  { id: "07", caption: "Photo: colour matching against a panel" },
  { id: "08", caption: "Photo: a technician measuring panel gaps" },
  { id: "09", caption: "Photo: the tire machine and balancer" },
  { id: "10", caption: "Photo: brake parts laid out on the bench" },
  { id: "11", caption: "Photo: the service counter" },
  { id: "12", caption: "Photo: a finished vehicle leaving the bay" },
];

/** Before-and-after pairs. Shot from the same angle, same light. */
export const workPairs: {
  id: string;
  title: string;
  detail: string;
  beforeAlt: string;
  afterAlt: string;
}[] = [
  {
    id: "rear-quarter",
    title: "Rear quarter panel",
    detail: "[TBC: make, model, year and what was done]",
    beforeAlt: "Photo: rear quarter panel before repair, same angle",
    afterAlt: "Photo: rear quarter panel after repair, same angle",
  },
  {
    id: "front-end",
    title: "Front end and bumper",
    detail: "[TBC: make, model, year and what was done]",
    beforeAlt: "Photo: front end before repair, same angle",
    afterAlt: "Photo: front end after repair, same angle",
  },
  {
    id: "door-and-paint",
    title: "Door skin and paint",
    detail: "[TBC: make, model, year and what was done]",
    beforeAlt: "Photo: door before repair, same angle",
    afterAlt: "Photo: door after repair, same angle",
  },
];
