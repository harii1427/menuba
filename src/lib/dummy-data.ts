export type Hotel = {
  id: string;
  name: string;
  location: string;
  logoUrl: string;
  status: 'active' | 'inactive' | 'pending';
  subscriptionPlan: 'basic' | 'premium' | 'enterprise';
  createdAt: Date;
};

export type MenuItem = {
  id: string;
  name:string;
  description: string;
  price: number;
  category: 'Starters' | 'Mains' | 'Desserts' | 'Beverages';
  imageUrl: string;
  imageHint: string;
  videoUrl?: string;
  hotelId: string;
};

export type Table = {
  id: string;
  number: number;
  hotelId: string;
};

export type Order = {
  id: string;
  tableId: string;
  hotelId: string;
  items: { menuItemId: string; quantity: number }[];
  status: 'new' | 'preparing' | 'ready' | 'completed';
  total: number;
  createdAt: Date;
};


export const DUMMY_HOTELS: Hotel[] = [
  {
    id: 'clxysiotj000014m958ilqavj',
    name: 'The Grand Emerald',
    location: 'New York, USA',
    logoUrl: 'https://picsum.photos/seed/logo1/100/100',
    status: 'active',
    subscriptionPlan: 'premium',
    createdAt: new Date('2023-01-15'),
  },
  {
    id: 'clxyskls8000114m9h2gza8b5',
    name: 'Seaside Resort',
    location: 'Malibu, USA',
    logoUrl: 'https://picsum.photos/seed/logo2/100/100',
    status: 'active',
    subscriptionPlan: 'basic',
    createdAt: new Date('2023-03-20'),
  },
  {
    id: 'clxyskn2f000214m91b2b3a4c',
    name: 'Mountain View Lodge',
    location: 'Aspen, USA',
    logoUrl: 'https://picsum.photos/seed/logo3/100/100',
    status: 'inactive',
    subscriptionPlan: 'basic',
    createdAt: new Date('2023-05-10'),
  },
    {
    id: 'clxyskoex000314m9dfl03g4h',
    name: 'Urban Oasis Hotel',
    location: 'London, UK',
    logoUrl: 'https://picsum.photos/seed/logo4/100/100',
    status: 'pending',
    subscriptionPlan: 'premium',
    createdAt: new Date('2023-08-01'),
  },
];

export const DUMMY_MENU_ITEMS: MenuItem[] = [
  // The Grand Emerald Menu
  {
    id: 'menu-1', hotelId: 'clxysiotj000014m958ilqavj', name: 'Burrata Salad', 
    description: 'Fresh burrata with heirloom tomatoes, basil, and a balsamic glaze.', 
    price: 18.00, category: 'Starters', imageUrl: 'https://picsum.photos/seed/starter1/400/300', imageHint: 'burrata salad'
  },
  {
    id: 'menu-2', hotelId: 'clxysiotj000014m958ilqavj', name: 'Grilled Octopus', 
    description: 'Tender grilled octopus with a lemon-herb vinaigrette.', 
    price: 22.00, category: 'Starters', imageUrl: 'https://picsum.photos/seed/starter2/400/300', imageHint: 'grilled octopus'
  },
  {
    id: 'menu-3', hotelId: 'clxysiotj000014m958ilqavj', name: 'Filet Mignon', 
    description: '8oz center-cut filet, served with potato gratin and asparagus.', 
    price: 55.00, category: 'Mains', imageUrl: 'https://picsum.photos/seed/main1/400/300', imageHint: 'filet mignon'
  },
  {
    id: 'menu-4', hotelId: 'clxysiotj000014m958ilqavj', name: 'Pan-Seared Scallops', 
    description: 'Served with a saffron risotto and citrus beurre blanc.', 
    price: 42.00, category: 'Mains', imageUrl: 'https://picsum.photos/seed/main2/400/300', imageHint: 'seared scallops'
  },
  {
    id: 'menu-5', hotelId: 'clxysiotj000014m958ilqavj', name: 'Chocolate Lava Cake', 
    description: 'Molten chocolate cake with a raspberry coulis and vanilla bean ice cream.', 
    price: 15.00, category: 'Desserts', imageUrl: 'https://picsum.photos/seed/dessert1/400/300', imageHint: 'lava cake'
  },
  {
    id: 'menu-6', hotelId: 'clxysiotj000014m958ilqavj', name: 'Classic Tiramisu', 
    description: 'Espresso-soaked ladyfingers layered with mascarpone cream.', 
    price: 14.00, category: 'Desserts', imageUrl: 'https://picsum.photos/seed/dessert2/400/300', imageHint: 'tiramisu'
  },
  {
    id: 'menu-7', hotelId: 'clxysiotj000014m958ilqavj', name: 'Sparkling Water', 
    description: 'San Pellegrino (750ml).', 
    price: 8.00, category: 'Beverages', imageUrl: 'https://picsum.photos/seed/bev1/400/300', imageHint: 'sparkling water'
  },
];

export const DUMMY_TABLES: Table[] = Array.from({ length: 20 }, (_, i) => ({
  id: `${i + 1}`,
  number: i + 1,
  hotelId: 'clxysiotj000014m958ilqavj',
}));

export const DUMMY_ORDERS: Order[] = [
    {
        id: 'order-1', tableId: '3', hotelId: 'clxysiotj000014m958ilqavj', 
        items: [{ menuItemId: 'menu-1', quantity: 1 }, { menuItemId: 'menu-3', quantity: 1 }], 
        status: 'new', total: 73.00, createdAt: new Date(Date.now() - 1000 * 60 * 2)
    },
    {
        id: 'order-2', tableId: '8', hotelId: 'clxysiotj000014m958ilqavj', 
        items: [{ menuItemId: 'menu-4', quantity: 2 }], 
        status: 'new', total: 84.00, createdAt: new Date(Date.now() - 1000 * 60 * 5)
    },
    {
        id: 'order-3', tableId: '5', hotelId: 'clxysiotj000014m958ilqavj', 
        items: [{ menuItemId: 'menu-5', quantity: 1 }, { menuItemId: 'menu-6', quantity: 1 }], 
        status: 'preparing', total: 29.00, createdAt: new Date(Date.now() - 1000 * 60 * 8)
    },
    {
        id: 'order-4', tableId: '12', hotelId: 'clxysiotj000014m958ilqavj', 
        items: [{ menuItemId: 'menu-2', quantity: 1 }], 
        status: 'ready', total: 22.00, createdAt: new Date(Date.now() - 1000 * 60 * 15)
    },
];

export const getHotelById = (id: string) => DUMMY_HOTELS.find(h => h.id === id);
export const getMenuByHotelId = (hotelId: string) => DUMMY_MENU_ITEMS.filter(item => item.hotelId === hotelId);
export const getTablesByHotelId = (hotelId: string) => DUMMY_TABLES.filter(table => table.hotelId === hotelId);
export const getOrdersByHotelId = (hotelId: string) => DUMMY_ORDERS.filter(order => order.hotelId === hotelId);
