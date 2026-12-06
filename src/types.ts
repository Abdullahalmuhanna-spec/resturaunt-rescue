export type ServiceType = 'restaurant_websites' | 'digital_menu' | 'menu_board' | 'branding' | 'menu_design';
export type RequestStatus = 'pending' | 'in_review' | 'preview_ready' | 'completed';

export interface PreviewRequestPayload {
  full_name: string;
  email: string;
  business_name: string;
  business_type: string;
  service_requested: ServiceType;
  phone?: string;
  current_website_or_menu?: string;
  notes?: string;
}

export interface CustomerRequest extends PreviewRequestPayload {
  id: string;
  status: RequestStatus;
  created_at: string;
}

export interface ServiceItem {
  id: ServiceType;
  title: string;
  tagline: string;
  description: string;
  idealFor?: string;
  features?: string[];
  deliverables: string[];
  estimatedTime?: string;
  badge?: string;
  isComingSoon?: boolean;
}

export interface PortfolioProject {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  overview: string;
  coverImage: string;
  secondaryImages: string[];
  designFeatures: {
    title: string;
    description: string;
  }[];
  menuDesignHighlights: string[];
  mobileExperienceNotes: string;
  demoUrl?: string;
  isConcept?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface MenuItem {
  id: string;
  name: string;
  nameAr?: string;
  category: string;
  description: string;
  price: string;
  image: string;
  tags?: string[];
  isPopular?: boolean;
  isSignature?: boolean;
  calories?: string;
  dietary?: string[];
}

export interface BrandingPalette {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  description: string;
}

export interface BrandingLogoStyle {
  id: string;
  name: string;
  fontClass: string;
  tagline: string;
  monogram: string;
  styleDescription: string;
}

export interface MenuBoardItem {
  name: string;
  description?: string;
  price: string;
  badge?: string;
  desc?: string;
  highlight?: boolean;
}

export interface MenuBoardColumn {
  heading: string;
  items: MenuBoardItem[];
}

export interface MenuBoardSlide {
  id: string;
  label: string;
  title: string;
  subtitle?: string;
  timeLabel?: string;
  tagline?: string;
  bannerSpecial?: string;
  columns: MenuBoardColumn[];
  featuredItem: {
    name: string;
    tagline: string;
    price: string;
    image: string;
    badge: string;
  };
  promoBanner?: {
    badge: string;
    heading: string;
    sub: string;
    price: string;
  };
}

export interface ContactMessagePayload {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  businessName?: string;
}
