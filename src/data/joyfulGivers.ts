import { Language } from '../types';

/** A string available in every supported language. Add a key here when a new approved language is introduced. */
export type Localized = Record<Language, string>;

export type ApprovalStatus = 'approved' | 'recommended';

export type ValueAccent = 'teal' | 'gold' | 'navy';

export type CoreValueIcon = 'faith' | 'love' | 'unity' | 'service' | 'leadership' | 'solidarity' | 'joy';

export interface CoreValue {
  id: CoreValueIcon;
  name: Localized;
  meaning: Localized;
  accent: ValueAccent;
}

export type ObjectiveTheme = 'formation' | 'service' | 'unity' | 'skills' | 'action';

export type ObjectiveIcon =
  | 'formation'
  | 'humanitarian'
  | 'peace'
  | 'volunteer'
  | 'leadership'
  | 'activities'
  | 'digital'
  | 'challenges'
  | 'sharing';

export interface Objective {
  id: string;
  theme: ObjectiveTheme;
  icon: ObjectiveIcon;
  title: Localized;
  text: Localized;
}

export interface IdentityPillar {
  id: 'serve' | 'share' | 'support' | 'lead';
  label: Localized;
}

/** Mission text split into segments so keywords can be highlighted interactively. */
export interface MissionSegment {
  text: string;
  keyword?: string;
}

export interface MissionKeyword {
  id: string;
  label: Localized;
  group: 'action' | 'fosters';
}

export interface CharismStep {
  id: 'founder' | 'province' | 'joyful-givers';
  eyebrow: Localized;
  title: Localized;
  quote?: Localized;
  body: Localized;
}

/**
 * Status of the statements below. They were supplied as *recommended* wording for registration.
 * Switch to 'approved' once the committee confirms them; the "awaiting approval" notice then disappears.
 */
export const statementStatus: ApprovalStatus = 'recommended';

export const joyfulGiversUi = {
  tag: { en: 'Joyful Givers', ta: 'ஜோய்புல் கிவர்ஸ்' },
  title: { en: 'Who we are and what we live for', ta: 'நாம் யார், எதற்காக வாழ்கிறோம்' },
  identity: {
    en: 'Joyful Givers brings together young people from the different parts of Sri Lanka where the Oblate Fathers serve — to serve humanity, share their talents, support vulnerable communities and grow into responsible leaders in the modern world.',
    ta: 'அமலமரி அருட்தந்தையர் பணியாற்றும் இலங்கையின் பல்வேறு பகுதிகளைச் சேர்ந்த இளைஞர்களை ஜோய்புல் கிவர்ஸ் ஒன்றிணைக்கிறது — மனிதகுலத்திற்குச் சேவை செய்யவும், தங்கள் திறமைகளைப் பகிரவும், நலிவுற்ற சமூகங்களுக்கு ஆதரவளிக்கவும், நவீன உலகில் பொறுப்புள்ள தலைவர்களாக வளரவும்.',
  },
  pendingNotice: {
    en: 'Recommended statements – awaiting final approval for registration',
    ta: 'பரிந்துரைக்கப்பட்ட வாசகங்கள் – பதிவுக்கான இறுதி ஒப்புதலுக்காகக் காத்திருக்கின்றன',
  },
  visionLabel: { en: 'Vision', ta: 'நோக்கு' },
  visionCaption: { en: 'The young people we hope to form', ta: 'நாம் உருவாக்க விரும்பும் இளைஞர்கள்' },
  vision: {
    en: 'Young people who are not only concerned about their own future, but also committed to the wellbeing of others and the transformation of society.',
    ta: 'தங்கள் சொந்த எதிர்காலத்தைப் பற்றி மட்டுமன்றி, பிறரின் நலனுக்கும் சமூக மாற்றத்திற்கும் அர்ப்பணிப்புள்ள இளைஞர்கள்.',
  },
  missionLabel: { en: 'Mission', ta: 'பணி' },
  missionCaption: {
    en: 'What Joyful Givers does, and how it lives out the vision',
    ta: 'ஜோய்புல் கிவர்ஸ் செய்வதும், நோக்கை வாழ்வாக்கும் விதமும்',
  },
  missionHint: {
    en: 'Hover or tap a word to see it in the mission',
    ta: 'பணி வாசகத்தில் காண ஒரு சொல்லைத் தொடுங்கள்',
  },
  missionGroupAction: { en: 'We', ta: 'நாம்' },
  missionGroupFosters: { en: 'We foster', ta: 'நாம் வளர்ப்பவை' },
  valuesTag: { en: 'Seven core values', ta: 'ஏழு அடிப்படை விழுமியங்கள்' },
  valuesTitle: { en: 'The foundation of everything we do', ta: 'எமது ஒவ்வொரு செயலின் அடித்தளம்' },
  valuesLead: {
    en: 'Select a value to explore what it means for a Joyful Giver.',
    ta: 'ஒரு ஜோய்புல் கிவருக்கு அதன் பொருளை அறிய ஒரு விழுமியத்தைத் தேர்ந்தெடுங்கள்.',
  },
  previous: { en: 'Previous value', ta: 'முந்தைய விழுமியம்' },
  next: { en: 'Next value', ta: 'அடுத்த விழுமியம்' },
  objectivesTag: { en: 'Objectives', ta: 'குறிக்கோள்கள்' },
  objectivesTitle: { en: 'How we put the mission into action', ta: 'பணியை எவ்வாறு செயலாக்குகிறோம்' },
  filterAll: { en: 'All', ta: 'அனைத்தும்' },
  charismTag: { en: 'Connection with the Oblate charism', ta: 'அமலமரி அருட்கொடையுடனான தொடர்பு' },
  charismTitle: { en: 'One spirit, handed on to a new generation', ta: 'புதிய தலைமுறைக்குக் கையளிக்கப்படும் ஒரே ஆவி' },
  provinceVisionLabel: { en: 'Province vision', ta: 'மாகாண நோக்கு' },
} satisfies Record<string, Localized>;

export const identityPillars: IdentityPillar[] = [
  { id: 'serve', label: { en: 'Serve humanity', ta: 'மனிதகுலத்திற்குச் சேவை' } },
  { id: 'share', label: { en: 'Share talents', ta: 'திறமைகளைப் பகிர்தல்' } },
  { id: 'support', label: { en: 'Support vulnerable communities', ta: 'நலிவுற்றோருக்கு ஆதரவு' } },
  { id: 'lead', label: { en: 'Become responsible leaders', ta: 'பொறுப்புள்ள தலைவர்களாதல்' } },
];

export const missionKeywords: MissionKeyword[] = [
  { id: 'inspire', group: 'action', label: { en: 'Inspire', ta: 'ஊக்குவித்தல்' } },
  { id: 'empower', group: 'action', label: { en: 'Empower', ta: 'வலுவூட்டல்' } },
  { id: 'unite', group: 'action', label: { en: 'Unite', ta: 'ஒன்றிணைத்தல்' } },
  { id: 'spiritual', group: 'fosters', label: { en: 'Spiritual growth', ta: 'ஆன்மீக வளர்ச்சி' } },
  { id: 'leadership', group: 'fosters', label: { en: 'Leadership', ta: 'தலைமைத்துவம்' } },
  { id: 'solidarity', group: 'fosters', label: { en: 'Solidarity', ta: 'ஒருமைப்பாடு' } },
  { id: 'responsibility', group: 'fosters', label: { en: 'Social responsibility', ta: 'சமூகப் பொறுப்புணர்வு' } },
];

export const missionStatement: Record<Language, MissionSegment[]> = {
  en: [
    { text: 'To ' },
    { text: 'inspire', keyword: 'inspire' },
    { text: ', ' },
    { text: 'empower', keyword: 'empower' },
    { text: ' and ' },
    { text: 'unite', keyword: 'unite' },
    { text: ' young people through the Oblate spirit of love and service, fostering ' },
    { text: 'spiritual growth', keyword: 'spiritual' },
    { text: ', ' },
    { text: 'leadership', keyword: 'leadership' },
    { text: ', ' },
    { text: 'solidarity', keyword: 'solidarity' },
    { text: ' and ' },
    { text: 'social responsibility', keyword: 'responsibility' },
    { text: ', while encouraging them to become active agents of positive transformation in the Church and society.' },
  ],
  ta: [
    { text: 'அமலமரியின் அன்பு மற்றும் சேவை மனப்பான்மையின் வழியாக இளைஞர்களை ' },
    { text: 'ஊக்குவித்து', keyword: 'inspire' },
    { text: ', ' },
    { text: 'வலுவூட்டி', keyword: 'empower' },
    { text: ', ' },
    { text: 'ஒன்றிணைத்து', keyword: 'unite' },
    { text: ', ' },
    { text: 'ஆன்மீக வளர்ச்சி', keyword: 'spiritual' },
    { text: ', ' },
    { text: 'தலைமைத்துவம்', keyword: 'leadership' },
    { text: ', ' },
    { text: 'ஒருமைப்பாடு', keyword: 'solidarity' },
    { text: ', ' },
    { text: 'சமூகப் பொறுப்புணர்வு', keyword: 'responsibility' },
    { text: ' ஆகியவற்றை வளர்த்து, திருச்சபையிலும் சமூகத்திலும் நேர்மறையான மாற்றத்தின் செயலூக்கமுள்ள முகவர்களாக அவர்கள் உருவாக ஊக்கமளித்தல்.' },
  ],
};

export const coreValues: CoreValue[] = [
  {
    id: 'faith',
    accent: 'navy',
    name: { en: 'Faith', ta: 'விசுவாசம்' },
    meaning: { en: 'Living according to Gospel values', ta: 'நற்செய்தி விழுமியங்களின்படி வாழ்தல்' },
  },
  {
    id: 'love',
    accent: 'gold',
    name: { en: 'Love', ta: 'அன்பு' },
    meaning: { en: 'Loving and accepting every human being', ta: 'ஒவ்வொரு மனிதரையும் அன்புசெய்து ஏற்றுக்கொள்ளுதல்' },
  },
  {
    id: 'unity',
    accent: 'teal',
    name: { en: 'Unity', ta: 'ஒற்றுமை' },
    meaning: {
      en: 'Building friendship beyond religious, cultural and social differences',
      ta: 'சமய, கலாசார, சமூக வேறுபாடுகளைக் கடந்து நட்பைக் கட்டியெழுப்புதல்',
    },
  },
  {
    id: 'service',
    accent: 'navy',
    name: { en: 'Service', ta: 'சேவை' },
    meaning: {
      en: 'Giving our time and talents to those in need',
      ta: 'தேவையில் உள்ளோருக்கு எமது நேரத்தையும் திறமைகளையும் வழங்குதல்',
    },
  },
  {
    id: 'leadership',
    accent: 'gold',
    name: { en: 'Leadership', ta: 'தலைமைத்துவம்' },
    meaning: {
      en: 'Forming responsible and courageous young leaders',
      ta: 'பொறுப்புள்ள, துணிவுமிக்க இளம் தலைவர்களை உருவாக்குதல்',
    },
  },
  {
    id: 'solidarity',
    accent: 'teal',
    name: { en: 'Solidarity', ta: 'ஒருமைப்பாடு' },
    meaning: {
      en: 'Standing with the poor, vulnerable and marginalised',
      ta: 'ஏழைகள், நலிவுற்றோர், ஒதுக்கப்பட்டோருடன் உடனிருத்தல்',
    },
  },
  {
    id: 'joy',
    accent: 'gold',
    name: { en: 'Joy', ta: 'மகிழ்ச்சி' },
    meaning: {
      en: 'Serving others with enthusiasm, generosity and happiness',
      ta: 'ஆர்வத்துடனும் தாராள மனத்துடனும் மகிழ்ச்சியுடனும் பிறருக்குச் சேவை செய்தல்',
    },
  },
];

export const objectiveThemes: { id: ObjectiveTheme; label: Localized }[] = [
  { id: 'formation', label: { en: 'Faith & formation', ta: 'விசுவாச உருவாக்கம்' } },
  { id: 'service', label: { en: 'Service & outreach', ta: 'சேவை & களப்பணி' } },
  { id: 'unity', label: { en: 'Peace & unity', ta: 'அமைதி & ஒற்றுமை' } },
  { id: 'skills', label: { en: 'Skills & growth', ta: 'திறன் வளர்ச்சி' } },
  { id: 'action', label: { en: 'Social action', ta: 'சமூகச் செயற்பாடு' } },
];

export const objectives: Objective[] = [
  {
    id: 'obj-1',
    theme: 'formation',
    icon: 'formation',
    title: { en: 'Oblate formation', ta: 'அமலமரி உருவாக்கம்' },
    text: {
      en: 'To form young people according to the spirituality and missionary charism of St. Eugene de Mazenod.',
      ta: 'புனித யூஜின் டி மசினோட்டின் ஆன்மீகத்திற்கும் மறைப்பணி அருட்கொடைக்கும் ஏற்ப இளைஞர்களை உருவாக்குதல்.',
    },
  },
  {
    id: 'obj-2',
    theme: 'service',
    icon: 'humanitarian',
    title: { en: 'Humanitarian action', ta: 'மனிதாபிமானப் பணி' },
    text: {
      en: 'To organise humanitarian activities and community development programmes.',
      ta: 'மனிதாபிமானச் செயற்பாடுகளையும் சமூக அபிவிருத்தித் திட்டங்களையும் ஒழுங்கமைத்தல்.',
    },
  },
  {
    id: 'obj-3',
    theme: 'unity',
    icon: 'peace',
    title: { en: 'Peace & harmony', ta: 'அமைதி & நல்லிணக்கம்' },
    text: {
      en: 'To promote peace, reconciliation, religious harmony and social unity among young people.',
      ta: 'இளைஞர்களிடையே அமைதி, நல்லிணக்கம், சமய நல்லுறவு மற்றும் சமூக ஒற்றுமையை மேம்படுத்துதல்.',
    },
  },
  {
    id: 'obj-4',
    theme: 'service',
    icon: 'volunteer',
    title: { en: 'Volunteer service', ta: 'தன்னார்வச் சேவை' },
    text: {
      en: 'To encourage volunteerism and selfless service towards children, women, elderly people and vulnerable communities.',
      ta: 'சிறுவர்கள், பெண்கள், முதியோர் மற்றும் நலிவுற்ற சமூகங்களுக்கான தன்னார்வத் தொண்டையும் தன்னலமற்ற சேவையையும் ஊக்குவித்தல்.',
    },
  },
  {
    id: 'obj-5',
    theme: 'skills',
    icon: 'leadership',
    title: { en: 'Leadership skills', ta: 'தலைமைத்துவத் திறன்கள்' },
    text: {
      en: 'To develop leadership, communication, teamwork and entrepreneurial skills among youth.',
      ta: 'இளைஞர்களிடையே தலைமைத்துவம், தொடர்பாடல், குழுப்பணி மற்றும் தொழில்முனைவுத் திறன்களை வளர்த்தல்.',
    },
  },
  {
    id: 'obj-6',
    theme: 'skills',
    icon: 'activities',
    title: { en: 'Education, culture & sport', ta: 'கல்வி, கலாசாரம் & விளையாட்டு' },
    text: {
      en: 'To organise educational, cultural, environmental, recreational and sports activities.',
      ta: 'கல்வி, கலாசார, சுற்றுச்சூழல், பொழுதுபோக்கு மற்றும் விளையாட்டுச் செயற்பாடுகளை ஒழுங்கமைத்தல்.',
    },
  },
  {
    id: 'obj-7',
    theme: 'skills',
    icon: 'digital',
    title: { en: 'Responsible digital life', ta: 'பொறுப்பான டிஜிட்டல் வாழ்வு' },
    text: {
      en: 'To encourage responsible use of technology and social media.',
      ta: 'தொழில்நுட்பத்தையும் சமூக ஊடகங்களையும் பொறுப்புடன் பயன்படுத்துவதை ஊக்குவித்தல்.',
    },
  },
  {
    id: 'obj-8',
    theme: 'action',
    icon: 'challenges',
    title: { en: 'Tackling social challenges', ta: 'சமூகச் சவால்களை எதிர்கொள்ளல்' },
    text: {
      en: 'To promote youth participation in addressing social challenges, including drug abuse, unemployment, poverty and environmental degradation.',
      ta: 'போதைப்பொருள் பாவனை, வேலையின்மை, வறுமை, சுற்றுச்சூழல் சீரழிவு உள்ளிட்ட சமூகச் சவால்களுக்குத் தீர்வு காண்பதில் இளைஞர் பங்களிப்பை ஊக்குவித்தல்.',
    },
  },
  {
    id: 'obj-9',
    theme: 'unity',
    icon: 'sharing',
    title: { en: 'Sharing across Sri Lanka', ta: 'இலங்கை முழுவதும் பகிர்வு' },
    text: {
      en: 'To create opportunities for young people to share their talents, experiences and resources across different parts of Sri Lanka.',
      ta: 'இலங்கையின் பல்வேறு பகுதிகளைச் சேர்ந்த இளைஞர்கள் தங்கள் திறமைகள், அனுபவங்கள் மற்றும் வளங்களைப் பகிர்ந்துகொள்ள வாய்ப்புகளை உருவாக்குதல்.',
    },
  },
];

export const charismSteps: CharismStep[] = [
  {
    id: 'founder',
    eyebrow: { en: '1816 · Founder', ta: '1816 · நிறுவுநர்' },
    title: { en: 'St. Eugene de Mazenod', ta: 'புனித யூஜின் டி மசினோட்' },
    body: {
      en: 'Founded the Missionary Oblates of Mary Immaculate with a missionary charism: bringing the Good News to the poor.',
      ta: 'ஏழைகளுக்கு நற்செய்தியை அறிவிக்கும் மறைப்பணி அருட்கொடையுடன் அமலமரி மறைபரப்பாளர் சபையை நிறுவினார்.',
    },
  },
  {
    id: 'province',
    eyebrow: { en: 'Oblate Province of Jaffna', ta: 'யாழ்ப்பாண அமலமரி மாகாணம்' },
    title: { en: 'A renewed, just and free society', ta: 'புதுப்பிக்கப்பட்ட, நீதியான, சுதந்திரமான சமூகம்' },
    quote: {
      en: '“A life towards a renewed, just and free society.”',
      ta: '“புதுப்பிக்கப்பட்ட, நீதியான, சுதந்திரமான சமூகத்தை நோக்கிய வாழ்வு.”',
    },
    body: {
      en: 'Its mission is to work for a healing society through the light of the Good News.',
      ta: 'நற்செய்தியின் ஒளியில் குணமளிக்கும் சமூகத்திற்காக உழைப்பதே அதன் பணி.',
    },
  },
  {
    id: 'joyful-givers',
    eyebrow: { en: 'Today · Youth', ta: 'இன்று · இளைஞர்' },
    title: { en: 'Joyful Givers', ta: 'ஜோய்புல் கிவர்ஸ்' },
    body: {
      en: 'Our vision of young people committed to the transformation of society grows directly from the Province’s call to a renewed, just and healing society.',
      ta: 'சமூக மாற்றத்திற்கு அர்ப்பணிப்புள்ள இளைஞர்கள் என்ற எமது நோக்கு, புதுப்பிக்கப்பட்ட, நீதியான, குணமளிக்கும் சமூகம் என்ற மாகாணத்தின் அழைப்பிலிருந்தே பிறக்கிறது.',
    },
  },
];
