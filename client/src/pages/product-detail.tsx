import { useState } from 'react';
import { useParams, Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/lib/cart-context';
import { Minus, Plus, ShoppingCart, ArrowLeft } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { Product } from '@shared/schema';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();
  const { addToCart } = useCart();

  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ['/api/products', id],
  });

  const { data: allProducts } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const relatedProducts = allProducts
    ?.filter((p) => p.category === product?.category && p.id !== product?.id)
    .slice(0, 3) || [];

  const handleAddToCart = () => {
    if (!product) return;
    
    if (product.stockQuantity === 0) {
      toast({
        title: 'Out of Stock',
        description: 'This product is currently unavailable.',
        variant: 'destructive',
      });
      return;
    }

    if (quantity > product.stockQuantity) {
      toast({
        title: 'Insufficient Stock',
        description: `Only ${product.stockQuantity} available.`,
        variant: 'destructive',
      });
      return;
    }

    addToCart(
      {
        productId: product.id,
        name: product.name,
        price: parseFloat(product.price),
        image: product.image,
        requiresRefrigeration: product.requiresRefrigeration,
      },
      quantity
    );

    toast({
      title: 'Added to Cart',
      description: `${quantity} ${product.name} added to your cart.`,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="aspect-square bg-muted rounded-md animate-pulse" />
            <div className="space-y-4">
              <div className="h-8 bg-muted rounded w-3/4 animate-pulse" />
              <div className="h-6 bg-muted rounded w-1/4 animate-pulse" />
              <div className="h-20 bg-muted rounded animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <Link href="/products">
            <Button>Back to Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/products">
          <Button variant="ghost" className="mb-8" data-testid="button-back">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="aspect-square overflow-hidden rounded-md">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              data-testid="img-product"
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-col gap-6">
            <div>
              <Badge variant="secondary" className="mb-3">{product.category}</Badge>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4" data-testid="text-product-name">
                {product.name}
              </h1>
              <p className="text-3xl font-bold text-primary mb-6" data-testid="text-product-price">
                ${parseFloat(product.price).toFixed(2)}
              </p>
              <p className="text-lg text-muted-foreground mb-6" data-testid="text-product-description">
                {product.description}
              </p>
            </div>

            {/* Nonna's Story */}
            <Card className="bg-accent">
              <CardContent className="p-6">
                <h3 className="font-handwritten text-2xl text-primary mb-3">Nonna's Note</h3>
                <p className="text-muted-foreground italic" data-testid="text-product-story">
                  {product.story}
                </p>
              </CardContent>
            </Card>

            {/* Stock Status */}
            <div>
              {product.stockQuantity === 0 ? (
                <Badge variant="destructive" className="text-base px-4 py-2">Out of Stock</Badge>
              ) : product.stockQuantity <= 5 ? (
                <Badge variant="destructive" className="text-base px-4 py-2" data-testid="text-low-stock">
                  Only {product.stockQuantity} left in stock!
                </Badge>
              ) : (
                <Badge variant="secondary" className="text-base px-4 py-2" data-testid="text-in-stock">
                  In Stock
                </Badge>
              )}
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <label className="font-semibold text-lg">Quantity:</label>
              <div className="flex items-center gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  data-testid="button-decrease-quantity"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-xl font-semibold w-12 text-center" data-testid="text-quantity">
                  {quantity}
                </span>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                  disabled={quantity >= product.stockQuantity}
                  data-testid="button-increase-quantity"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              size="lg"
              onClick={handleAddToCart}
              disabled={product.stockQuantity === 0}
              className="w-full text-lg min-h-12"
              data-testid="button-add-to-cart"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              {product.stockQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
            </Button>

            {product.requiresRefrigeration && (
              <p className="text-sm text-muted-foreground" data-testid="text-refrigeration-notice">
                * This product requires refrigerated shipping
              </p>
            )}
          </div>
        </div>

        {/* Product Information Accordion */}
        <div className="max-w-3xl mb-16">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="ingredients">
              <AccordionTrigger className="text-lg font-semibold" data-testid="accordion-ingredients">
                Ingredients
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {product.ingredients}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="preparation">
              <AccordionTrigger className="text-lg font-semibold" data-testid="accordion-preparation">
                Preparation Method
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {product.preparationMethod}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="storage">
              <AccordionTrigger className="text-lg font-semibold" data-testid="accordion-storage">
                Storage Instructions
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {product.storageInstructions}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="serving">
              <AccordionTrigger className="text-lg font-semibold" data-testid="accordion-serving">
                Serving Suggestions
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {product.servingSuggestions}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-serif text-3xl font-bold mb-8" data-testid="text-related-title">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/product/${relatedProduct.id}`}>
                  <Card className="overflow-hidden hover-elevate active-elevate-2 h-full" data-testid={`card-related-${relatedProduct.id}`}>
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-serif text-xl font-semibold mb-2">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-lg font-bold text-primary">
                        ${parseFloat(relatedProduct.price).toFixed(2)}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
