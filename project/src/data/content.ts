export interface WeddingStory {
  id: string;
  title: string;
  location: string;
  year: string;
  image: string;
  description: string;
  span: 'tall' | 'wide' | 'normal';
}

export interface Service {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  location: string;
  year: string;
}

export interface FilmEntry {
  id: string;
  title: string;
  location: string;
  year: string;
  image: string;
  duration: string;
}

export const heroImage =
  'https://images.pexels.com/photos/32149795/pexels-photo-32149795.jpeg?auto=compress&cs=tinysrgb&w=1920';

export const weddingStories: WeddingStory[] = [
  {
    id: 'mumbai-wedding',
    title: 'A Wedding in Mumbai',
    location: 'Mumbai',
    year: '2026',
    image:
      'https://images.pexels.com/photos/38785696/pexels-photo-38785696.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A grand celebration where tradition met the sea breeze of the city that never sleeps.',
    span: 'tall',
  },
  {
    id: 'royal-jaipur',
    title: 'A Royal Celebration',
    location: 'Jaipur',
    year: '2026',
    image:
      'https://images.pexels.com/photos/32679917/pexels-photo-32679917.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Palace walls, golden light, and a love story worthy of royalty.',
    span: 'wide',
  },
  {
    id: 'intimate-goa',
    title: 'An Intimate Love Story',
    location: 'Goa',
    year: '2026',
    image:
      'https://images.pexels.com/photos/10123068/pexels-photo-10123068.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Sunset vows by the ocean, with only the waves as witnesses.',
    span: 'normal',
  },
  {
    id: 'black-white-vows',
    title: 'Vows in Monochrome',
    location: 'Udaipur',
    year: '2025',
    image:
      'https://images.pexels.com/photos/32862210/pexels-photo-32862210.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A study in contrast — drama, emotion, and timeless elegance.',
    span: 'normal',
  },
  {
    id: 'tradition-ritual',
    title: 'Sacred Traditions',
    location: 'Kolkata',
    year: '2025',
    image:
      'https://images.pexels.com/photos/32327732/pexels-photo-32327732.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Every ritual, every blessing, preserved in cinematic detail.',
    span: 'wide',
  },
  {
    id: 'first-dance',
    title: 'The First Dance',
    location: 'Delhi',
    year: '2025',
    image:
      'https://images.pexels.com/photos/28123410/pexels-photo-28123410.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A single moment suspended in light, music, and forever.',
    span: 'tall',
  },
];

export const films: FilmEntry[] = [
  {
    id: 'film-1',
    title: 'The Roy Wedding Film — Mumbai',
    location: 'Mumbai',
    year: '2026',
    image:
      'https://images.pexels.com/photos/32483856/pexels-photo-32483856.jpeg?auto=compress&cs=tinysrgb&w=1600',
    duration: '4:32',
  },
  {
    id: 'film-2',
    title: 'A Royal Celebration — Jaipur',
    location: 'Jaipur',
    year: '2026',
    image:
      'https://images.pexels.com/photos/17000480/pexels-photo-17000480.jpeg?auto=compress&cs=tinysrgb&w=1600',
    duration: '5:18',
  },
  {
    id: 'film-3',
    title: 'Intimate Vows — Goa',
    location: 'Goa',
    year: '2026',
    image:
      'https://images.pexels.com/photos/8845902/pexels-photo-8845902.jpeg?auto=compress&cs=tinysrgb&w=1600',
    duration: '3:47',
  },
];

export const services: Service[] = [
  {
    id: 'wedding-photography',
    name: 'Wedding Photography',
    description: 'Editorial-quality photographs that capture every glance, tear, and celebration.',
    image:
      'https://images.pexels.com/photos/29891248/pexels-photo-29891248.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'wedding-cinematography',
    name: 'Wedding Cinematography',
    description: 'Cinematic films crafted with the artistry and pacing of a feature production.',
    image:
      'https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'pre-wedding',
    name: 'Pre-Wedding',
    description: 'Stories told before the big day — location, mood, and the two of you.',
    image:
      'https://images.pexels.com/photos/8815319/pexels-photo-8815319.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'haldi',
    name: 'Haldi',
    description: 'The colour, the laughter, the chaos — every joyful splash preserved.',
    image:
      'https://images.pexels.com/photos/35327940/pexels-photo-35327940.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'mehendi',
    name: 'Mehendi',
    description: 'Intricate patterns and intimate moments, captured in fine detail.',
    image:
      'https://images.pexels.com/photos/2566520/pexels-photo-2566520.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'sangeet',
    name: 'Sangeet',
    description: 'Music, movement, and magic — the night that sets the stage for forever.',
    image:
      'https://images.pexels.com/photos/12417635/pexels-photo-12417635.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'reception',
    name: 'Reception',
    description: 'Elegance under the lights — your first dance, your last toast, your grand finale.',
    image:
      'https://images.pexels.com/photos/10360899/pexels-photo-10360899.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'drone-coverage',
    name: 'Drone Coverage',
    description: 'Breathtaking aerial perspectives that reveal the scale and beauty of your day.',
    image:
      'https://images.pexels.com/photos/8414416/pexels-photo-8414416.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'cinematic-films',
    name: 'Cinematic Wedding Films',
    description: 'Complete wedding stories edited into films you will want to relive for years.',
    image:
      'https://images.pexels.com/photos/20677992/pexels-photo-20677992.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote:
      'They didn\'t just capture our wedding. They captured everything we felt that day.',
    clientName: 'Ananya & Rohan',
    location: 'Mumbai',
    year: '2026',
  },
  {
    id: 't2',
    quote:
      'When we watched the film for the first time, we were back in that moment. Every detail, every emotion — it was all there.',
    clientName: 'Priya & Arjun',
    location: 'Jaipur',
    year: '2026',
  },
  {
    id: 't3',
    quote:
      'We have seen a lot of wedding photography. Nothing comes close to what The Roy Wedding Films delivered. It felt like a movie about us.',
    clientName: 'Sneha & Vikram',
    location: 'Goa',
    year: '2025',
  },
  {
    id: 't4',
    quote:
      'From the first call to the final film, every step felt personal, considered, and deeply professional.',
    clientName: 'Aditi & Karan',
    location: 'Udaipur',
    year: '2025',
  },
];

export const instagramImages: string[] = [
  'https://images.pexels.com/photos/21751236/pexels-photo-21751236.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/38147801/pexels-photo-38147801.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/35508916/pexels-photo-35508916.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/22679062/pexels-photo-22679062.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/30739867/pexels-photo-30739867.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/24549086/pexels-photo-24549086.jpeg?auto=compress&cs=tinysrgb&w=600',
];

export const aboutImage =
  'https://images.pexels.com/photos/38383591/pexels-photo-38383591.jpeg?auto=compress&cs=tinysrgb&w=1200';

export const aboutSecondaryImage =
  'https://images.pexels.com/photos/32109232/pexels-photo-32109232.jpeg?auto=compress&cs=tinysrgb&w=800';

export const ctaBackgroundImage =
  'https://images.pexels.com/photos/38785696/pexels-photo-38785696.jpeg?auto=compress&cs=tinysrgb&w=1920';

export const navLinks = [
  { label: 'Stories', href: '#stories' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Films', href: '#films' },
  { label: 'Contact', href: '#contact' },
];
