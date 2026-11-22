import { ref } from 'vue'

export const products = ref([
  {
    id: 1,
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse',
    price: 24.99,
    category: 'Electronics',
    quantity: 36,
    status: 'Active',
  },
  {
    id: 2,
    name: 'Laptop Stand',
    description: 'Adjustable aluminum laptop stand',
    price: 39.99,
    category: 'Accessories',
    quantity: 18,
    status: 'Active',
  },
  {
    id: 3,
    name: 'USB-C Hub',
    description: '7-in-1 USB-C adapter',
    price: 49.5,
    category: 'Electronics',
    quantity: 22,
    status: 'Active',
  },
  {
    id: 4,
    name: 'Desk Lamp',
    description: 'LED desk lamp with adjustable brightness',
    price: 32,
    category: 'Home & Living',
    quantity: 0,
    status: 'Inactive',
  },
])
