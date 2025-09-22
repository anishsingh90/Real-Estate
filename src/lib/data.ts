import { Property, User, FaqItem } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  return {
    imageUrl: image?.imageUrl || `https://picsum.photos/seed/${id}/600/400`,
    imageHint: image?.imageHint || 'placeholder',
  };
};

export const properties: Property[] = [
  { id: '1', title: 'Modern Family Home', price: 750000, address: '123 Maple St', city: 'Springfield', state: 'IL', zip: '62704', bedrooms: 4, bathrooms: 3, sqft: 2800, type: 'House', ...getImage('property-1'), isFeatured: true, isSaved: true },
  { id: '2', title: 'Cozy Suburban Getaway', price: 450000, address: '456 Oak Ave', city: 'Shelbyville', state: 'IL', zip: '62565', bedrooms: 3, bathrooms: 2, sqft: 2200, type: 'House', ...getImage('property-2'), isFeatured: true, isSaved: false },
  { id: '3', title: 'Luxury Downtown Apartment', price: 1200000, address: '789 Pine Ln', city: 'Capital City', state: 'IL', zip: '62701', bedrooms: 2, bathrooms: 2, sqft: 1500, type: 'Apartment', ...getImage('property-3'), isFeatured: true, isSaved: true },
  { id: '4', title: 'Spacious Family Villa', price: 980000, address: '101 Palm Dr', city: 'Springfield', state: 'IL', zip: '62704', bedrooms: 5, bathrooms: 4, sqft: 4000, type: 'House', ...getImage('property-4'), isSaved: false },
  { id: '5', title: 'Chic Urban Loft', price: 850000, address: '212 Center St', city: 'Capital City', state: 'IL', zip: '62701', bedrooms: 1, bathrooms: 1, sqft: 1200, type: 'Loft', ...getImage('property-5'), isSaved: true },
  { id: '6', title: 'Quaint Countryside Cottage', price: 320000, address: '333 River Rd', city: 'Ogdenville', state: 'IL', zip: '61859', bedrooms: 2, bathrooms: 1, sqft: 1800, type: 'House', ...getImage('property-6'), isSaved: false },
  { id: '7', title: 'Modern Beachfront Condo', price: 1500000, address: '444 Ocean Blvd', city: 'Springfield', state: 'IL', zip: '62704', bedrooms: 3, bathrooms: 3, sqft: 2000, type: 'Condo', ...getImage('property-7'), isSaved: false },
  { id: '8', title: 'Rustic Mountain Cabin', price: 600000, address: '555 Forest Ln', city: 'North Haverbrook', state: 'IL', zip: '60543', bedrooms: 3, bathrooms: 2, sqft: 2400, type: 'House', ...getImage('property-8'), isSaved: false },
  { id: '9', title: 'Sleek Minimalist Apartment', price: 680000, address: '666 High St', city: 'Capital City', state: 'IL', zip: '62701', bedrooms: 2, bathrooms: 2, sqft: 1300, type: 'Apartment', ...getImage('property-9'), isSaved: true },
  { id: '10', title: 'Historic Townhouse', price: 720000, address: '777 Old Town Rd', city: 'Springfield', state: 'IL', zip: '62704', bedrooms: 3, bathrooms: 2.5, sqft: 2600, type: 'Townhouse', ...getImage('property-10'), isSaved: false },
  { id: '11', title: 'Expansive Ranch', price: 890000, address: '888 Prairie Ln', city: 'Shelbyville', state: 'IL', zip: '62565', bedrooms: 4, bathrooms: 3, sqft: 3500, type: 'House', ...getImage('property-11'), isSaved: false },
  { id: '12', title: 'Rooftop Penthouse', price: 2500000, address: '999 Skyline Dr', city: 'Capital City', state: 'IL', zip: '62701', bedrooms: 4, bathrooms: 5, sqft: 4500, type: 'Penthouse', ...getImage('property-12'), isSaved: false },
];

export const featuredProperties = properties.filter(p => p.isFeatured);
export const savedProperties = properties.filter(p => p.isSaved);

export const users: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', ...getImage('user-1'), savedProperties: ['1', '3', '5', '9'] },
  { id: '2', name: 'Bob Williams', email: 'bob@example.com', ...getImage('user-2'), savedProperties: [] },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', ...getImage('user-3'), savedProperties: [] },
  { id: '4', name: 'Diana Prince', email: 'diana@example.com', ...getImage('user-4'), savedProperties: [] },
];

export const faqs: FaqItem[] = [
    {
      id: 'faq1',
      question: 'How do I schedule a viewing?',
      answer:
        'You can schedule a viewing by navigating to the property page and clicking the "Schedule Viewing" button. You will be prompted to select a date and time that works for you. Our agent will then confirm the appointment via email.',
    },
    {
      id: 'faq2',
      question: 'What is the application process?',
      answer:
        'To apply for a property, you must fill out an online application form, which includes a credit check and background check. A non-refundable application fee is required. Once submitted, our team will review your application and get back to you within 2-3 business days.',
    },
    {
      id: 'faq3',
      question: 'Are utilities included in the rent?',
      answer:
        'This varies by property. Please check the "Amenities" section on the property details page for information on which utilities are included. Typically, water and trash removal are included, while tenants are responsible for electricity, gas, and internet.',
    },
    {
      id: 'faq4',
      question: 'What is your pet policy?',
      answer:
        'Our pet policy differs from property to property. Some landlords allow pets with a pet deposit and monthly pet rent, while others have a strict no-pet policy. You can filter properties by "pet-friendly" to see available options.',
    },
  ];
