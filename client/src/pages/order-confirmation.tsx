import { useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { useCart } from '@/lib/cart-context';

export default function OrderConfirmation() {
  const [location] = useLocation();
  const { clearCart } = useCart();
  const params = new URLSearchParams(location.split('?')[1]);
  const paymentIntent = params.get('payment_intent');

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="text-center p-12">
          <CheckCircle className="h-20 w-20 mx-auto mb-6 text-green-600" />
          <h1 className="font-serif text-4xl font-bold mb-4" data-testid="text-success-title">
            Order Confirmed!
          </h1>
          <p className="text-lg text-muted-foreground mb-6" data-testid="text-success-message">
            Thank you for your order! We've received your payment and will begin preparing your authentic Italian products right away.
          </p>
          
          {paymentIntent && (
            <p className="text-sm text-muted-foreground mb-8" data-testid="text-order-number">
              Order Reference: {paymentIntent}
            </p>
          )}

          <CardContent className="bg-accent rounded-md p-6 mb-8">
            <h2 className="font-semibold text-lg mb-3">What happens next?</h2>
            <ul className="text-left space-y-2 text-muted-foreground">
              <li>• You'll receive a confirmation email shortly</li>
              <li>• We'll carefully prepare your order with love</li>
              <li>• Your items will be shipped with refrigerated packaging if needed</li>
              <li>• Expect delivery within 3-5 business days</li>
            </ul>
          </CardContent>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" data-testid="button-continue-shopping">
                Continue Shopping
              </Button>
            </Link>
            <Link href="/">
              <Button size="lg" variant="outline" data-testid="button-home">
                Return Home
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
