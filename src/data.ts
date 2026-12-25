export type Category =
  | 'All'
  | 'School Stationery'
  | 'Notebooks & Registers'
  | 'Pens & Writing'
  | 'Art & Craft'
  | 'Office Essentials'
  | 'Files & Folders'
  | 'School Accessories'
  | 'Creative Supplies';

export type Product = {
  name: string;
  category: Exclude<Category, 'All'>;
  description: string;
  image: string;
  accent: string;
};

export const business = {
  name: 'Mahadev Stationery',
  location: 'Bengaluru, Karnataka, India',
  mapUrl: 'https://www.google.com/maps/place/Mahadev+Stationery/@12.8820675,77.672364',
  mapEmbedUrl: 'https://www.google.com/maps?q=12.8820675,77.672364&z=16&output=embed',
  xeroxUploadUrl: 'https://sam-clouds.netlify.app/',
  phone: '',
  whatsapp: '',
  hours: '',
};

export const categoryOptions: Category[] = [
  'All',
  'School Stationery',
  'Notebooks & Registers',
  'Pens & Writing',
  'Art & Craft',
  'Office Essentials',
  'Files & Folders',
  'School Accessories',
  'Creative Supplies',
];

export const categories = [
  {
    name: 'School Stationery' as const,
    eyebrow: '01 / Everyday learning',
    image: 'https://images.pexels.com/photos/236135/pexels-photo-236135.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tone: 'yellow',
  },
  {
    name: 'Notebooks & Registers' as const,
    eyebrow: '02 / Put ideas on paper',
    image: 'https://images.pexels.com/photos/28921196/pexels-photo-28921196.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tone: 'blue',
  },
  {
    name: 'Pens & Writing' as const,
    eyebrow: '03 / Make your mark',
    image: 'https://images.pexels.com/photos/5594313/pexels-photo-5594313.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tone: 'orange',
  },
  {
    name: 'Art & Craft' as const,
    eyebrow: '04 / Make something bright',
    image: 'https://images.pexels.com/photos/7908546/pexels-photo-7908546.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tone: 'peach',
  },
  {
    name: 'Office Essentials' as const,
    eyebrow: '05 / Work, sorted',
    image: 'https://images.pexels.com/photos/29765799/pexels-photo-29765799.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tone: 'mint',
  },
  {
    name: 'Files & Folders' as const,
    eyebrow: '06 / Keep it together',
    image: 'https://images.pexels.com/photos/29765807/pexels-photo-29765807.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tone: 'lavender',
  },
  {
    name: 'School Accessories' as const,
    eyebrow: '07 / Ready for the day',
    image: 'https://images.pexels.com/photos/29765813/pexels-photo-29765813.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tone: 'sky',
  },
  {
    name: 'Creative Supplies' as const,
    eyebrow: '08 / Colour outside lines',
    image: 'https://images.pexels.com/photos/14719105/pexels-photo-14719105.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tone: 'coral',
  },
];

export const products: Product[] = [
  {
    name: 'Everyday Notebook',
    category: 'Notebooks & Registers',
    description: 'For lists, lessons and thoughts worth keeping.',
    image: 'https://images.pexels.com/photos/28921196/pexels-photo-28921196.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'yellow',
  },
  {
    name: 'Colour Tip Pens',
    category: 'Pens & Writing',
    description: 'Bright, smooth colour for notes and doodles.',
    image: 'https://images.pexels.com/photos/236135/pexels-photo-236135.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'blue',
  },
  {
    name: 'Watercolour Set',
    category: 'Art & Craft',
    description: 'A cheerful palette for little masterpieces.',
    image: 'https://images.pexels.com/photos/7908546/pexels-photo-7908546.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'orange',
  },
  {
    name: 'Creative Desk Set',
    category: 'Creative Supplies',
    description: 'A playful mix for making, sketching and sharing.',
    image: 'https://images.pexels.com/photos/10607184/pexels-photo-10607184.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'peach',
  },
  {
    name: 'Study Essentials',
    category: 'School Stationery',
    description: 'The dependable basics every school bag needs.',
    image: 'https://images.pexels.com/photos/10607156/pexels-photo-10607156.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'mint',
  },
  {
    name: 'Workday Organiser',
    category: 'Office Essentials',
    description: 'Simple tools to keep your desk in order.',
    image: 'https://images.pexels.com/photos/29765807/pexels-photo-29765807.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'sky',
  },
  {
    name: 'Project File',
    category: 'Files & Folders',
    description: 'Keep notes, projects and ideas neatly together.',
    image: 'https://images.pexels.com/photos/29765799/pexels-photo-29765799.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'coral',
  },
  {
    name: 'Paint & Make Kit',
    category: 'School Accessories',
    description: 'A colourful companion for school projects.',
    image: 'https://images.pexels.com/photos/14719105/pexels-photo-14719105.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'yellow',
  },
];
