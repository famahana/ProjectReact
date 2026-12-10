import * as SQLite from 'expo-sqlite';
import { CartItem, Order, Product } from '../types';

const db = SQLite.openDatabaseSync('tech_store.db');

export function initDatabase(): void {
  db.execSync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      price REAL NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      icon TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cart (
      productId INTEGER PRIMARY KEY,
      quantity INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      total REAL NOT NULL,
      itemsCount INTEGER NOT NULL,
      createdAt TEXT NOT NULL
    );
  `);

  const row = db.getFirstSync<{ count: number }>('SELECT COUNT(*) as count FROM products');
  if (!row || row.count === 0) {
    seedProducts();
  }
}

function seedProducts(): void {
  const initialProducts: Omit<Product, 'id'>[] = [
    {
      title: 'Sony WH-1000XM5',
      price: 13499,
      category: 'Аудіо',
      description: 'Бездротові навушники з активним шумозаглушенням та автономністю до 30 годин.',
      icon: 'headset-outline',
    },
    {
      title: 'Keychron K2 Pro',
      price: 4999,
      category: 'Периферія',
      description: 'Компактна механічна клавіатура з підтримкою QMK/VIA та швидкою заміною перемикачів.',
      icon: 'keypad-outline',
    },
    {
      title: 'Apple Watch SE',
      price: 10999,
      category: 'Гаджети',
      description: 'Розумний годинник із відстеженням тренувань, пульсу та сповіщень.',
      icon: 'watch-outline',
    },
    {
      title: 'Anker 737 PowerBank',
      price: 4299,
      category: 'Гаджети',
      description: 'Зовнішній акумулятор на 24 000 мА·год із потужністю заряджання до 140 Вт.',
      icon: 'battery-charging-outline',
    },
    {
      title: 'Logitech MX Master 3S',
      price: 4499,
      category: 'Периферія',
      description: 'Ергономічна бездротова миша з безшумними кліками та сенсором 8000 DPI.',
      icon: 'hardware-chip-outline',
    },
  ];

  for (const item of initialProducts) {
    db.runSync(
      'INSERT INTO products (title, price, category, description, icon) VALUES (?, ?, ?, ?, ?)',
      [item.title, item.price, item.category, item.description, item.icon]
    );
  }
}

export function getProducts(category?: string): Product[] {
  if (category && category !== 'Усі') {
    return db.getAllSync<Product>('SELECT * FROM products WHERE category = ?', [category]);
  }
  return db.getAllSync<Product>('SELECT * FROM products');
}

export function getProductById(id: number): Product | null {
  return db.getFirstSync<Product>('SELECT * FROM products WHERE id = ?', [id]);
}

export function getCartItems(): CartItem[] {
  return db.getAllSync<CartItem>(`
    SELECT c.productId, c.quantity, p.title, p.price, p.icon
    FROM cart c
    JOIN products p ON p.id = c.productId
  `);
}

export function addToCart(productId: number): void {
  const existing = db.getFirstSync<{ quantity: number }>(
    'SELECT quantity FROM cart WHERE productId = ?',
    [productId]
  );

  if (existing) {
    db.runSync('UPDATE cart SET quantity = quantity + 1 WHERE productId = ?', [productId]);
  } else {
    db.runSync('INSERT INTO cart (productId, quantity) VALUES (?, 1)', [productId]);
  }
}

export function changeCartQuantity(productId: number, delta: number): void {
  const existing = db.getFirstSync<{ quantity: number }>(
    'SELECT quantity FROM cart WHERE productId = ?',
    [productId]
  );
  if (!existing) return;

  const nextQty = existing.quantity + delta;
  if (nextQty <= 0) {
    db.runSync('DELETE FROM cart WHERE productId = ?', [productId]);
  } else {
    db.runSync('UPDATE cart SET quantity = ? WHERE productId = ?', [nextQty, productId]);
  }
}

export function createOrder(total: number, itemsCount: number): void {
  const createdAt = new Date().toLocaleString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  db.runSync('INSERT INTO orders (total, itemsCount, createdAt) VALUES (?, ?, ?)', [
    total,
    itemsCount,
    createdAt,
  ]);
  db.runSync('DELETE FROM cart');
}

export function getOrders(): Order[] {
  return db.getAllSync<Order>('SELECT * FROM orders ORDER BY id DESC');
}

export function resetStoreData(): void {
  db.execSync(`
    DROP TABLE IF EXISTS cart;
    DROP TABLE IF EXISTS orders;
    DROP TABLE IF EXISTS products;
  `);
  initDatabase();
}