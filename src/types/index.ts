export type Language = 'en' | 'ta';

export interface NavItem {
  id: string;
  labelEn: string;
  labelTa: string;
  href: string;
}

export type ActivityCategory = 'all' | 'formation' | 'leadership' | 'outreach' | 'counseling';

export interface Activity {
  id: string;
  titleEn: string;
  titleTa: string;
  category: ActivityCategory;
  categoryLabelEn: string;
  categoryLabelTa: string;
  summaryEn: string;
  summaryTa: string;
  descriptionEn: string;
  descriptionTa: string;
  locationEn: string;
  locationTa: string;
  scheduleEn: string;
  scheduleTa: string;
  impactEn: string;
  impactTa: string;
  image: string;
  statusBadge: 'confirmed' | 'pending_approval';
  statusBadgeTextEn: string;
  statusBadgeTextTa: string;
}

export interface EventItem {
  id: string;
  titleEn: string;
  titleTa: string;
  month: 'Nov' | 'Dec' | 'Jan' | 'Feb';
  day: string;
  year: string;
  timeEn: string;
  timeTa: string;
  locationEn: string;
  locationTa: string;
  categoryEn: string;
  categoryTa: string;
  summaryEn: string;
  summaryTa: string;
  fullDetailsEn: string[];
  fullDetailsTa: string[];
  coordinatorEn: string;
  coordinatorTa: string;
  statusBadge: 'confirmed' | 'provisional';
  statusTextEn: string;
  statusTextTa: string;
  rsvpRequired: boolean;
}

export interface YouthStory {
  id: string;
  titleEn: string;
  titleTa: string;
  authorEn: string;
  authorTa: string;
  roleEn: string;
  roleTa: string;
  dateEn: string;
  dateTa: string;
  image: string;
  leadQuoteEn: string;
  leadQuoteTa: string;
  summaryEn: string;
  summaryTa: string;
  paragraphsEn: string[];
  paragraphsTa: string[];
  themeTagEn: string;
  themeTagTa: string;
}

export type GalleryCategory = 'all' | 'field' | 'retreats' | 'empowerment' | 'culture';

export interface GalleryItem {
  id: string;
  titleEn: string;
  titleTa: string;
  category: GalleryCategory;
  categoryLabelEn: string;
  categoryLabelTa: string;
  type: 'image' | 'video';
  src: string;
  captionEn: string;
  captionTa: string;
  dateEn: string;
  dateTa: string;
  locationEn: string;
  locationTa: string;
  youtubeId?: string;
}

export interface ResourceItem {
  id: string;
  titleEn: string;
  titleTa: string;
  categoryEn: string;
  categoryTa: string;
  format: 'PDF' | 'DOCX' | 'MP3';
  size: string;
  descriptionEn: string;
  descriptionTa: string;
  status: 'Approved' | 'Awaiting Final Approval';
  statusTa: 'அங்கீகரிக்கப்பட்டது' | 'இறுதி ஒப்புதலுக்காக காத்திருக்கிறது';
  downloadUrl: string;
}

export interface ContactSubmission {
  fullName: string;
  email: string;
  phone: string;
  age: string;
  parish: string;
  interest: string;
  message: string;
}
