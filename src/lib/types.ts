export type Property = {
  id: string;
  title: string;
  price: number;
  address: string;
  city: string;
  state: string;
  zip: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  type: 'House' | 'Apartment' | 'Condo' | 'Townhouse';
  imageUrl: string;
  imageHint: string;
  isFeatured?: boolean;
  isSaved?: boolean;
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  avatarHint: string;
  savedProperties: string[];
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};
