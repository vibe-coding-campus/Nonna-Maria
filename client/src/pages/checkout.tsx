import { useState, useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/lib/cart-context';
import { apiRequest } from '@/lib/queryClient';
import { checkoutFormSchema, type CheckoutFormData } from '@shared/schema';
import { Loader2 } from 'lucide-react';

// Initialize Stripe with graceful fallback
const stripePromise = import.meta.env.VITE_STRIPE_PUBLIC_KEY 
  ? loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY)
  : null;

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const { cart, subtotal, hasRefrigeratedItems, clearCart } = useCart();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const TAX_RATE = 0.08875;
  const STANDARD_SHIPPING = 9.99;
  const REFRIGERATED_SHIPPING = 24.99;

  const shippingCost = hasRefrigeratedItems ? REFRIGERATED_SHIPPING : STANDARD_SHIPPING;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shippingCost + tax;

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      shippingAddress: '',
      shippingCity: '',
      shippingState: '',
      shippingZip: '',
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    const formData = form.getValues();
    const formValidation = checkoutFormSchema.safeParse(formData);
    
    if (!formValidation.success) {
      toast({
        title: 'Please fill in all required fields',
        description: 'Check the form for errors',
        variant: 'destructive',
      });
      return;
    }

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/order-confirmation`,
        },
      });

      if (error) {
        toast({
          title: 'Payment Failed',
          description: error.message,
          variant: 'destructive',
        });
        setIsProcessing(false);
      } else {
        clearCart();
        toast({
          title: 'Order Placed!',
          description: 'Thank you for your purchase!',
        });
      }
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-2xl">Shipping Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Form {...form}>
            <FormField
              control={form.control}
              name="customerName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base">Full Name</FormLabel>
                  <FormControl>
                    <Input {...field} className="text-base" data-testid="input-name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="customerEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base">Email</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} className="text-base" data-testid="input-email" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="customerPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base">Phone</FormLabel>
                    <FormControl>
                      <Input type="tel" {...field} className="text-base" data-testid="input-phone" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="shippingAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base">Street Address</FormLabel>
                  <FormControl>
                    <Input {...field} className="text-base" data-testid="input-address" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="shippingCity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base">City</FormLabel>
                    <FormControl>
                      <Input {...field} className="text-base" data-testid="input-city" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="shippingState"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base">State</FormLabel>
                    <FormControl>
                      <Input placeholder="NY" {...field} className="text-base" data-testid="input-state" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="shippingZip"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base">ZIP Code</FormLabel>
                    <FormControl>
                      <Input {...field} className="text-base" data-testid="input-zip" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-2xl">Payment Information</CardTitle>
        </CardHeader>
        <CardContent>
          <PaymentElement />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-2xl">Order Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between text-lg">
            <span className="text-muted-foreground">Subtotal:</span>
            <span className="font-semibold" data-testid="text-checkout-subtotal">
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-lg">
            <span className="text-muted-foreground">
              Shipping{hasRefrigeratedItems && ' (Refrigerated)'}:
            </span>
            <span className="font-semibold" data-testid="text-checkout-shipping">
              ${shippingCost.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-lg">
            <span className="text-muted-foreground">Tax:</span>
            <span className="font-semibold" data-testid="text-checkout-tax">
              ${tax.toFixed(2)}
            </span>
          </div>
          <div className="border-t pt-3">
            <div className="flex justify-between text-2xl font-bold">
              <span>Total:</span>
              <span className="text-primary" data-testid="text-checkout-total">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Button
        type="submit"
        size="lg"
        disabled={!stripe || isProcessing}
        className="w-full text-lg min-h-12"
        data-testid="button-place-order"
      >
        {isProcessing ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Processing...
          </>
        ) : (
          `Place Order - $${total.toFixed(2)}`
        )}
      </Button>
    </form>
  );
}

export default function Checkout() {
  const { cart, subtotal, hasRefrigeratedItems } = useCart();
  const [, setLocation] = useLocation();
  const [clientSecret, setClientSecret] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const TAX_RATE = 0.08875;
  const STANDARD_SHIPPING = 9.99;
  const REFRIGERATED_SHIPPING = 24.99;

  const shippingCost = hasRefrigeratedItems ? REFRIGERATED_SHIPPING : STANDARD_SHIPPING;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shippingCost + tax;

  useEffect(() => {
    if (cart.length === 0) {
      setLocation('/cart');
      return;
    }

    if (!stripePromise) {
      setError('Payment processing is not available at this time.');
      return;
    }

    apiRequest('POST', '/api/create-payment-intent', {
      amount: total,
      items: cart,
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to initialize payment');
        }
        return res.json();
      })
      .then((data) => {
        if (data.clientSecret) {
          setClientSecret(data.clientSecret);
        } else {
          throw new Error('Invalid payment response');
        }
      })
      .catch((err) => {
        console.error('Error creating payment intent:', err);
        setError('Unable to initialize payment. Please try again or contact us for assistance.');
        toast({
          title: 'Payment Error',
          description: 'Unable to initialize checkout. Please try again.',
          variant: 'destructive',
        });
      });
  }, [cart, total]);

  if (error || !stripePromise) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-3xl font-bold mb-4">Payment System Unavailable</h1>
          <p className="text-muted-foreground mb-8">
            {error || "We're experiencing technical difficulties with our payment system. Please try again later or contact us directly."}
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/cart">
              <Button variant="outline">Back to Cart</Button>
            </Link>
            <Link href="/contact">
              <Button>Contact Us</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full" aria-label="Loading" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-bold mb-8" data-testid="text-checkout-title">
          Checkout
        </h1>

        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <CheckoutForm />
        </Elements>
      </div>
    </div>
  );
}
