import { db } from "./db";
import { productTable, salesTable } from "./schema";

export async function seed() {
  console.log("Seeding database");
  await db.insert(productTable).values([
    {
      name: "Wireless Mouse",
      category: "Electronics",
      price: 999.99,
      stock: 50,
    },
    {
      name: "Gaming Keyboard",
      category: "Electronics",
      price: 2499.99,
      stock: 30,
    },
    { name: "Office Chair", category: "Furniture", price: 5499.99, stock: 20 },
    {
      name: "Water Bottle",
      category: "Home & Kitchen",
      price: 299.99,
      stock: 100,
    },
    {
      name: "Running Shoes",
      category: "Sportswear",
      price: 3999.99,
      stock: 40,
    },
  ]);

  await db.insert(salesTable).values([
    {
      product_id: 1,
      quantity: 2,
      total_amount: 1999.98,
      customer_name: "Alice",
      region: "North",
    },
    {
      product_id: 2,
      quantity: 1,
      total_amount: 2499.99,
      customer_name: "Bob",
      region: "West",
    },
    {
      product_id: 3,
      quantity: 3,
      total_amount: 16499.97,
      customer_name: "Charlie",
      region: "South",
    },
    {
      product_id: 4,
      quantity: 5,
      total_amount: 1499.95,
      customer_name: "Diana",
      region: "East",
    },
    {
      product_id: 5,
      quantity: 2,
      total_amount: 7999.98,
      customer_name: "Ethan",
      region: "Central",
    },
  ]);
}

seed();
