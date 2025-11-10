import type { Express } from 'express';
import { createServer, type Server } from 'http';
import Stripe from 'stripe';
import { storage } from './storage';
import { insertOrderSchema, insertContactInquirySchema } from '@shared/schema';

// Initialize Stripe - referencing javascript_stripe blueprint
// Only throw if attempting to use Stripe without the key
let stripe: Stripe | null = null;
if (process.env.STRIPE_SECRET_KEY) {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2023-10-16',
  });
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Product routes
  app.get('/api/products', async (req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error: any) {
      res.status(500).json({ message: 'Error fetching products: ' + error.message });
    }
  });

  app.get('/api/products/:id', async (req, res) => {
    try {
      const product = await storage.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(product);
    } catch (error: any) {
      res.status(500).json({ message: 'Error fetching product: ' + error.message });
    }
  });

  // Stripe payment route for one-time payments - from javascript_stripe blueprint
  app.post('/api/create-payment-intent', async (req, res) => {
    try {
      if (!stripe) {
        return res.status(500).json({ 
          message: 'Payment processing is not configured. Please contact support.' 
        });
      }

      const { amount } = req.body;
      
      if (!amount || amount <= 0) {
        return res.status(400).json({ message: 'Invalid amount' });
      }

      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: 'usd',
        automatic_payment_methods: {
          enabled: true,
        },
      });

      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      res
        .status(500)
        .json({ message: 'Error creating payment intent: ' + error.message });
    }
  });

  // Order creation route
  app.post('/api/orders', async (req, res) => {
    try {
      const validationResult = insertOrderSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({
          message: 'Invalid order data',
          errors: validationResult.error.errors,
        });
      }

      const order = await storage.createOrder(validationResult.data);
      res.json(order);
    } catch (error: any) {
      res.status(500).json({ message: 'Error creating order: ' + error.message });
    }
  });

  // Contact form submission route
  app.post('/api/contact', async (req, res) => {
    try {
      const validationResult = insertContactInquirySchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({
          message: 'Invalid contact form data',
          errors: validationResult.error.errors,
        });
      }

      const inquiry = await storage.createContactInquiry(validationResult.data);
      res.json(inquiry);
    } catch (error: any) {
      res.status(500).json({ message: 'Error submitting contact form: ' + error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
