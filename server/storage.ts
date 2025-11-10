import {
  type Product,
  type InsertProduct,
  type Order,
  type InsertOrder,
  type ContactInquiry,
  type InsertContactInquiry,
} from '@shared/schema';
import { randomUUID } from 'crypto';

// Modified storage interface for e-commerce
export interface IStorage {
  // Products
  getAllProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  updateProductStock(id: string, quantity: number): Promise<Product | undefined>;

  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrderById(id: string): Promise<Order | undefined>;

  // Contact Inquiries
  createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private orders: Map<string, Order>;
  private contactInquiries: Map<string, ContactInquiry>;

  constructor() {
    this.products = new Map();
    this.orders = new Map();
    this.contactInquiries = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const products: Omit<Product, 'id'>[] = [
      {
        name: "Nonna's Marinara Sauce",
        category: 'Sauces',
        description: 'Traditional marinara sauce made with San Marzano tomatoes, fresh basil, and extra virgin olive oil. Simmered for 6 hours using our family recipe.',
        price: '12.99',
        image: '/assets/generated_images/Marinara_sauce_product_photo_0b9fb014.png',
        ingredients: 'San Marzano tomatoes (Italy), extra virgin olive oil, fresh basil, garlic, sea salt, black pepper',
        story: 'This is the sauce Nonna Rosa made every Sunday in Tuscany. The secret is patience – we let it simmer slowly for hours, just like she did. No shortcuts, no preservatives, just pure Italian tradition.',
        preparationMethod: 'Heat gently in a saucepan over medium heat for 5-7 minutes, stirring occasionally. Do not boil. Perfect over pasta, as a pizza base, or for dipping bread.',
        storageInstructions: 'Store in a cool, dry place. Once opened, refrigerate and use within 7 days.',
        servingSuggestions: 'Toss with spaghetti and fresh basil, use as a pizza sauce, or serve alongside meatballs. Pairs beautifully with a glass of Chianti.',
        stockQuantity: 24,
        requiresRefrigeration: false,
        featured: true,
      },
      {
        name: 'Arrabbiata Spicy Sauce',
        category: 'Sauces',
        description: 'Fiery tomato sauce with crushed red peppers and garlic. For those who like their pasta with a kick!',
        price: '13.99',
        image: '/assets/generated_images/Arrabbiata_sauce_product_photo_fc872fc2.png',
        ingredients: 'San Marzano tomatoes, extra virgin olive oil, crushed red pepper flakes, garlic, fresh parsley, sea salt',
        story: 'Giuseppe learned to make this in his hometown near Rome. "Arrabbiata" means angry in Italian – and this sauce definitely has some fire! But it\'s balanced with quality ingredients.',
        preparationMethod: 'Heat gently over medium heat. Add a splash of pasta water to thin if needed. The longer it sits, the spicier it gets!',
        storageInstructions: 'Store in pantry until opened, then refrigerate up to 10 days.',
        servingSuggestions: 'Classic over penne pasta with fresh parsley and Pecorino Romano. Also excellent for shakshuka or as a spicy dipping sauce.',
        stockQuantity: 18,
        requiresRefrigeration: false,
        featured: false,
      },
      {
        name: 'Basil Pesto',
        category: 'Sauces',
        description: 'Fresh basil pesto made with Italian basil, pine nuts, Parmigiano-Reggiano, and Ligurian olive oil.',
        price: '14.99',
        image: '/assets/generated_images/Pesto_sauce_product_photo_8c1fe037.png',
        ingredients: 'Fresh basil, pine nuts, Parmigiano-Reggiano DOP, Ligurian extra virgin olive oil, garlic, sea salt',
        story: 'We make this fresh every week using the same mortar and pestle technique Maria\'s grandmother used in Genoa. The bright green color tells you it\'s the real thing.',
        preparationMethod: 'Bring to room temperature before use. Toss with hot pasta and a bit of pasta water to create a creamy sauce. Do not heat directly.',
        storageInstructions: 'Keep refrigerated. Top with a thin layer of olive oil to prevent oxidation. Use within 5 days of opening.',
        servingSuggestions: 'Perfect with trofie or linguine. Also wonderful on bruschetta, in sandwiches, or stirred into minestrone soup.',
        stockQuantity: 15,
        requiresRefrigeration: true,
        featured: false,
      },
      {
        name: 'Traditional Italian Sausages',
        category: 'Meats',
        description: 'Handmade pork sausages with fennel, garlic, and Italian spices. Made fresh using Giuseppe\'s family recipe.',
        price: '16.99',
        image: '/assets/generated_images/Italian_sausage_product_photo_e26f3f6a.png',
        ingredients: 'Pork, fennel seeds, garlic, red wine, sea salt, black pepper, natural casing',
        story: 'Giuseppe learned sausage-making from his father, who learned from his father. This recipe has been in the family for four generations. We hand-stuff each sausage with care.',
        preparationMethod: 'Grill over medium heat for 15-20 minutes, turning occasionally. Or pan-fry in a bit of olive oil. Cook until internal temperature reaches 160°F.',
        storageInstructions: 'Keep frozen until ready to use. Thaw in refrigerator overnight. Use within 2 days of thawing.',
        servingSuggestions: 'Serve with sautéed peppers and onions, slice over pasta, or enjoy in a crusty roll with marinara sauce.',
        stockQuantity: 12,
        requiresRefrigeration: true,
        featured: true,
      },
      {
        name: 'Homemade Meatballs in Sauce',
        category: 'Meats',
        description: 'Tender beef and pork meatballs in our signature marinara sauce. Ready to heat and serve.',
        price: '18.99',
        image: '/assets/generated_images/Meatballs_product_photo_860b19b2.png',
        ingredients: 'Ground beef, ground pork, breadcrumbs, Parmigiano-Reggiano, eggs, fresh parsley, garlic, our marinara sauce',
        story: 'These are Maria\'s pride and joy. She makes them every morning, rolling each one by hand. The secret? A little love in every meatball, and using both beef and pork for the perfect texture.',
        preparationMethod: 'Heat gently in a pot or microwave until warmed through (about 10 minutes on stovetop). Serve immediately.',
        storageInstructions: 'Keep refrigerated. Use within 3 days or freeze for up to 3 months.',
        servingSuggestions: 'Serve over spaghetti with extra Parmesan, make a meatball sub, or enjoy on their own with crusty bread.',
        stockQuantity: 8,
        requiresRefrigeration: true,
        featured: true,
      },
      {
        name: 'Fresh Fettuccine Pasta',
        category: 'Pasta',
        description: 'Fresh egg pasta made daily with Italian semolina flour. Cooks in just 3 minutes!',
        price: '11.99',
        image: '/assets/generated_images/Fresh_pasta_product_photo_019161b3.png',
        ingredients: 'Semolina flour (Italy), eggs, water, salt',
        story: 'We roll this pasta every morning before the shop opens. Maria insists on using the same technique she learned as a girl – no machines can replace the feel of handmade pasta.',
        preparationMethod: 'Bring a large pot of salted water to boil. Add pasta and cook for 2-3 minutes until al dente. Fresh pasta cooks much faster than dried!',
        storageInstructions: 'Keep refrigerated and use within 5 days. Can be frozen for up to 2 months.',
        servingSuggestions: 'Perfect with Alfredo sauce, our pesto, or simply tossed with butter and Parmesan. The classic choice for fettuccine Alfredo.',
        stockQuantity: 20,
        requiresRefrigeration: true,
        featured: false,
      },
      {
        name: 'Artisan Ravioli - Ricotta & Spinach',
        category: 'Pasta',
        description: 'Hand-folded ravioli filled with creamy ricotta and fresh spinach. A labor of love.',
        price: '15.99',
        image: '/assets/generated_images/Fresh_pasta_product_photo_019161b3.png',
        ingredients: 'Pasta: semolina flour, eggs. Filling: ricotta cheese, spinach, Parmigiano-Reggiano, nutmeg, salt, pepper',
        story: 'Each ravioli is hand-folded by Maria. She can make 200 in an hour, but she never rushes. "The filling should be just right," she says, "not too much, not too little."',
        preparationMethod: 'Cook in boiling salted water for 4-5 minutes until they float. Drain gently and serve immediately.',
        storageInstructions: 'Keep refrigerated and use within 3 days. Can be frozen in a single layer, then transferred to a bag.',
        servingSuggestions: 'Serve with brown butter and sage, our marinara sauce, or a light cream sauce. Garnish with fresh Parmesan.',
        stockQuantity: 10,
        requiresRefrigeration: true,
        featured: false,
      },
      {
        name: 'Taste of Italy Gift Box',
        category: 'Gift Boxes',
        description: 'Curated selection of our most popular items. Perfect for gift-giving or trying our products!',
        price: '64.99',
        image: '/assets/generated_images/Gift_box_product_photo_1b72d683.png',
        ingredients: 'Includes: Marinara Sauce (1 jar), Pesto (1 jar), Fresh Fettuccine (1 lb), Biscotti (6 pieces), Extra Virgin Olive Oil (250ml)',
        story: 'We created this gift box for customers who want to share a taste of Italy with loved ones. Each item is carefully selected to showcase our best work.',
        preparationMethod: 'Each item includes individual preparation instructions. See product details for specifics.',
        storageInstructions: 'Follow storage instructions for each item. Some items require refrigeration.',
        servingSuggestions: 'Use the pasta and sauces for an authentic Italian dinner. Enjoy the biscotti with espresso. Drizzle the olive oil over salads or bread.',
        stockQuantity: 15,
        requiresRefrigeration: true,
        featured: false,
      },
      {
        name: 'Family Feast Gift Box',
        category: 'Gift Boxes',
        description: 'Everything you need for an authentic Italian family dinner for 4-6 people.',
        price: '89.99',
        image: '/assets/generated_images/Gift_box_product_photo_1b72d683.png',
        ingredients: 'Includes: Fresh Fettuccine (2 lbs), Marinara Sauce (2 jars), Meatballs in Sauce (1 container), Italian Sausages (1 lb), Parmigiano-Reggiano (8 oz)',
        story: 'This box contains everything for a Sunday dinner like we have in our family. Set the table, pour the wine, and enjoy time together – that\'s what Italian food is all about.',
        preparationMethod: 'Each component includes preparation instructions. Plan for a relaxed 30-40 minute cooking time.',
        storageInstructions: 'Refrigerate immediately upon arrival. Use fresh items within 3-5 days.',
        servingSuggestions: 'Start with bread and olive oil, serve the pasta with sauce and meatballs, grill the sausages on the side. Finish with fresh fruit and espresso.',
        stockQuantity: 6,
        requiresRefrigeration: true,
        featured: false,
      },
      {
        name: 'Sauce Lover\'s Collection',
        category: 'Gift Boxes',
        description: 'All four of our signature sauces in one beautiful gift box.',
        price: '52.99',
        image: '/assets/generated_images/Gift_box_product_photo_1b72d683.png',
        ingredients: 'Includes: Marinara Sauce (1 jar), Arrabbiata Sauce (1 jar), Pesto (1 jar), Vodka Sauce (1 jar)',
        story: 'For the sauce enthusiast! This collection lets you taste all our handmade sauces. Each one tells a different story of Italian cuisine.',
        preparationMethod: 'Each sauce has specific heating instructions. Generally, heat gently and avoid boiling.',
        storageInstructions: 'Unopened jars can be stored in pantry. Once opened, refrigerate and use within 7-10 days.',
        servingSuggestions: 'Try a different sauce each night of the week! Pair marinara with spaghetti, arrabbiata with penne, pesto with trofie, vodka sauce with rigatoni.',
        stockQuantity: 12,
        requiresRefrigeration: false,
        featured: false,
      },
    ];

    products.forEach((product) => {
      const id = randomUUID();
      this.products.set(id, { ...product, id });
    });
  }

  // Products
  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (p) => p.category === category
    );
  }

  async updateProductStock(
    id: string,
    quantity: number
  ): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (product) {
      product.stockQuantity = quantity;
      this.products.set(id, product);
      return product;
    }
    return undefined;
  }

  // Orders
  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      ...insertOrder,
      id,
      createdAt: new Date().toISOString(),
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrderById(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  // Contact Inquiries
  async createContactInquiry(
    insertInquiry: InsertContactInquiry
  ): Promise<ContactInquiry> {
    const id = randomUUID();
    const inquiry: ContactInquiry = {
      ...insertInquiry,
      id,
      createdAt: new Date().toISOString(),
    };
    this.contactInquiries.set(id, inquiry);
    return inquiry;
  }
}

export const storage = new MemStorage();
