import axios from 'axios';
import { Property } from '@/types/property';
import property1 from '@/assets/property-1.jpg';
import property2 from '@/assets/property-2.jpg';
import property3 from '@/assets/property-3.jpg';
import property4 from '@/assets/property-4.jpg';
import property5 from '@/assets/property-5.jpg';
import property6 from '@/assets/property-6.jpg';
import property7 from '@/assets/property-7.jpg';
import property8 from '@/assets/property-8.jpg';
import property9 from '@/assets/property-9.jpg';
import property10 from '@/assets/property-10.jpg';

const SHEET_ID = '14J1ITE9eSicsA4lam6yf9O68sxQqDeS_5qSNoQolNOk';
const SHEET_NAME = 'Sheet1'; // Default sheet name
// const API_KEY = 'YOUR_GOOGLE_SHEETS_API_KEY'; // You'll need to set up a Google Sheets API key

// Convert Google Sheets data to Property objects
const convertSheetDataToProperties = (rows: string[][]): Property[] => {
  if (!rows || rows.length <= 1) return [];
  
  // Skip header row
  return rows.slice(1).map((row, index) => ({
    id: `property-${index + 1}`,
    title: row[0] || '',
    description: row[1] || '',
    link: row[2] || '',
    publishDate: row[3] || '',
    location: row[4] || '',
    featured: index < 3, // Mark first 3 as featured
  }));
};

// Expanded mock data with more properties (based on typical Gulshan-e-Maymar listings)
const mockProperties: Property[] = [
  {
    id: '1',
    title: '3 Bedroom House in Gulshan-e-Maymar Block 16',
    description: 'Beautiful 3 bedroom house with modern amenities, parking space, and excellent location near main road. Ideal for family living with peaceful neighborhood.',
    link: 'https://example.com/property-1',
    publishDate: '2024-01-15',
    location: 'Gulshan-e-Maymar Block 16',
    image: property1,
    price: 'PKR 1.2 Crore',
    bedrooms: 3,
    bathrooms: 3,
    area: '120 sq yd',
    featured: true,
  },
  {
    id: '2',
    title: '2 Bedroom Apartment in Gulshan-e-Maymar Block 14',
    description: 'Modern 2 bedroom apartment with lift, security, and all facilities. Ready to move with excellent finishing and prime location.',
    link: 'https://example.com/property-2',
    publishDate: '2024-01-12',
    location: 'Gulshan-e-Maymar Block 14',
    image: property2,
    price: 'PKR 85 Lac',
    bedrooms: 2,
    bathrooms: 2,
    area: '900 sq ft',
    featured: true,
  },
  {
    id: '3',
    title: '4 Bedroom Villa in Gulshan-e-Maymar Block 18',
    description: 'Spacious 4 bedroom villa with garden, parking for 2 cars, and premium location. Perfect for large families with modern amenities.',
    link: 'https://example.com/property-3',
    publishDate: '2024-01-10',
    location: 'Gulshan-e-Maymar Block 18',
    image: property3,
    price: 'PKR 2.5 Crore',
    bedrooms: 4,
    bathrooms: 4,
    area: '200 sq yd',
    featured: true,
  },
  {
    id: '4',
    title: '1 Bedroom Studio in Gulshan-e-Maymar Block 12',
    description: 'Compact studio apartment perfect for single person or couple. Affordable and well-located with all basic amenities included.',
    link: 'https://example.com/property-4',
    publishDate: '2024-01-08',
    location: 'Gulshan-e-Maymar Block 12',
    image: property4,
    price: 'PKR 45 Lac',
    bedrooms: 1,
    bathrooms: 1,
    area: '500 sq ft',
    featured: false,
  },
  {
    id: '5',
    title: '3 Bedroom House in Gulshan-e-Maymar Block 15',
    description: 'Well-maintained house with modern kitchen, tiled floors, and peaceful neighborhood. Great investment opportunity.',
    link: 'https://example.com/property-5',
    publishDate: '2024-01-05',
    location: 'Gulshan-e-Maymar Block 15',
    image: property5,
    price: 'PKR 1.1 Crore',
    bedrooms: 3,
    bathrooms: 2,
    area: '100 sq yd',
    featured: false,
  },
  {
    id: '6',
    title: '5 Bedroom Double Storey House in Gulshan-e-Maymar Block 17',
    description: 'Spacious double storey house with 5 bedrooms, large garden, garage, and modern amenities. Perfect for joint families.',
    link: 'https://example.com/property-6',
    publishDate: '2024-01-18',
    location: 'Gulshan-e-Maymar Block 17',
    image: property6,
    price: 'PKR 3.2 Crore',
    bedrooms: 5,
    bathrooms: 4,
    area: '300 sq yd',
    featured: true,
  },
  {
    id: '7',
    title: '2 Bedroom Flat in Gulshan-e-Maymar Block 13',
    description: 'Modern 2 bedroom flat in multi-story building with elevator, security, and backup power. Near schools and markets.',
    link: 'https://example.com/property-7',
    publishDate: '2024-01-20',
    location: 'Gulshan-e-Maymar Block 13',
    image: property7,
    price: 'PKR 75 Lac',
    bedrooms: 2,
    bathrooms: 2,
    area: '850 sq ft',
    featured: false,
  },
  {
    id: '8',
    title: '4 Bedroom Bungalow in Gulshan-e-Maymar Block 19',
    description: 'Traditional style bungalow with modern amenities, large lawn, parking space, and excellent location on main road.',
    link: 'https://example.com/property-8',
    publishDate: '2024-01-22',
    location: 'Gulshan-e-Maymar Block 19',
    image: property8,
    price: 'PKR 2.8 Crore',
    bedrooms: 4,
    bathrooms: 3,
    area: '250 sq yd',
    featured: false,
  },
  {
    id: '9',
    title: 'Brand New 3 Bedroom House in Gulshan-e-Maymar Block 11',
    description: 'Newly constructed house with latest design, modern fixtures, tiled flooring, and all amenities. Ready for immediate possession.',
    link: 'https://example.com/property-9',
    publishDate: '2024-01-25',
    location: 'Gulshan-e-Maymar Block 11',
    image: property9,
    price: 'PKR 1.4 Crore',
    bedrooms: 3,
    bathrooms: 3,
    area: '140 sq yd',
    featured: false,
  },
  {
    id: '10',
    title: '6 Bedroom Corner House in Gulshan-e-Maymar Block 20',
    description: 'Premium corner plot house with 6 bedrooms, multiple parking spaces, large garden, and excellent ventilation. Prime investment.',
    link: 'https://example.com/property-10',
    publishDate: '2024-01-28',
    location: 'Gulshan-e-Maymar Block 20',
    image: property10,
    price: 'PKR 4.5 Crore',
    bedrooms: 6,
    bathrooms: 5,
    area: '400 sq yd',
    featured: true,
  },
];

export const fetchPropertiesFromSheet = async (): Promise<Property[]> => {
  try {
    // For now, return mock data
    // TODO: Replace with actual Google Sheets API call
    /*
    const response = await axios.get(
      `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${SHEET_NAME}?key=${API_KEY}`
    );
    return convertSheetDataToProperties(response.data.values);
    */
    
    return mockProperties;
  } catch (error) {
    console.error('Error fetching properties from Google Sheets:', error);
    return mockProperties; // Fallback to mock data
  }
};

export const getPropertyById = async (id: string): Promise<Property | null> => {
  const properties = await fetchPropertiesFromSheet();
  return properties.find(property => property.id === id) || null;
};

export const getFeaturedProperties = async (): Promise<Property[]> => {
  const properties = await fetchPropertiesFromSheet();
  return properties.filter(property => property.featured);
};