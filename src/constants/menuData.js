/** Text-based menu categories and items (prices in EUR) */
export const menuCategories = [
  {
    id: 'hot',
    title: 'Hot Coffee & Drinks',
    items: [
      { name: 'Espresso', price: '1' },
      { name: 'Cortado', price: '2' },
      { name: 'Cappuccino', price: '3' },
      { name: 'Flat White', price: '3' },
      { name: 'Americano', price: '2.20' },
      { name: 'V60', price: '4 / 6' },
      { name: 'Filter', price: '2' },
      { name: 'Chai Latte', price: '4' },
      { name: 'Matcha', price: '4' },
      { name: 'Tea', price: '2.50' },
    ],
  },
  {
    id: 'cold',
    title: 'Cold Drinks',
    items: [
      { name: 'Iced Latte', price: '3.20' },
      { name: 'Cold Brew', price: '2.80' },
      { name: 'Iced Tea', price: '2.80' },
      { name: 'Kombucha', price: '3.80' },
      { name: 'Bio Juices', price: '3.80' },
    ],
  },
  {
    id: 'food',
    title: 'Food & Sweets',
    items: [
      {
        name: 'Cakes',
        price: '3.50 / 4',
        note: 'Popular: Carrot Cake, Cheesecake',
      },
      {
        name: 'Pastries',
        price: '2.80',
        note: 'Popular: Pain au chocolat',
      },
      { name: 'Bagels', price: '4 / 6' },
      { name: 'Avo Toast', price: '6' },
      { name: 'Burrata Salad', price: '8' },
    ],
  },
]
