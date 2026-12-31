/**
 * The photo journey. Add entries here; no component needs to change.
 * A photo is shown only when `permission` is 'approved'. With none approved, the section and its links are hidden.
 * `python scripts/add-photo.py <file> <id>` resizes a photo, strips its metadata and prints an entry to paste.
 */
export type PhotoCategory = 'Hackathons' | 'IAESTE' | 'Internships' | 'Awards' | 'University' | 'Research' | 'Events';

export type Photo = {
  id: string;
  src: string;
  thumb: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  category: PhotoCategory;
  /** ISO date or year, only when verified. */
  date: string;
  event: string;
  location?: string;
  /** A section or project anchor on this site, such as "/projects/alertlens" or "/#experience". */
  related?: { label: string; href: string };
  source?: string;
  alt: string;
  permission: 'approved' | 'pending';
  featured?: boolean;
};

export const photos: Photo[] = [];

export const approvedPhotos = photos.filter(photo => photo.permission === 'approved').sort((a, b) => b.date.localeCompare(a.date));
