import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Shield, Truck, Heart } from 'lucide-react';
import heroImage from '@assets/generated_images/Maria_and_Giuseppe_hero_image_f28949bb.png';
import familyWorkingImage from '@assets/generated_images/Family_working_together_photo_bddb28f9.png';
import { useQuery } from '@tanstack/react-query';
import type { Product } from '@shared/schema';

export default function Home() {
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const featuredProducts = products?.filter((p) => p.featured).slice(0, 3) || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroImage})`,
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6" data-testid="text-hero-title">
            Authentic Italian Flavors from Our Family to Yours
          </h1>
          <p className="text-xl sm:text-2xl text-white mb-8" data-testid="text-hero-subtitle">
            Handcrafted in Brooklyn for 15 Years
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" variant="default" className="text-lg min-h-12 px-8" data-testid="button-shop-now">
                Shop Our Products
              </Button>
            </Link>
            <Link href="/about">
              <Button
                size="lg"
                variant="outline"
                className="text-lg min-h-12 px-8 bg-background/20 backdrop-blur-sm border-white/40 text-white hover:bg-background/30"
                data-testid="button-our-story"
              >
                Read Our Story
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4" data-testid="text-featured-title">
              Featured Products
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our most beloved authentic Italian specialties
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <div className="aspect-[4/3] bg-muted animate-pulse" />
                  <CardContent className="p-6">
                    <div className="h-6 bg-muted rounded mb-2 animate-pulse" />
                    <div className="h-4 bg-muted rounded w-2/3 animate-pulse" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <Card className="overflow-hidden hover-elevate active-elevate-2 h-full" data-testid={`card-product-${product.id}`}>
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-6">
                      <Badge variant="secondary" className="mb-3">{product.category}</Badge>
                      <h3 className="font-serif text-2xl font-semibold mb-2" data-testid={`text-product-name-${product.id}`}>
                        {product.name}
                      </h3>
                      <p className="text-muted-foreground mb-4 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-2xl text-primary" data-testid={`text-product-price-${product.id}`}>
                          ${parseFloat(product.price).toFixed(2)}
                        </span>
                        <Button data-testid={`button-view-details-${product.id}`}>View Details</Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/products">
              <Button size="lg" variant="outline" data-testid="button-view-all-products">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Family Story Preview */}
      <section className="py-16 sm:py-20 bg-accent">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-6" data-testid="text-story-title">
                A Family Legacy of Authentic Italian Cooking
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                For over 15 years, Maria and Giuseppe Rossi have been bringing the flavors of their Italian homeland to Brooklyn. Each product is crafted with traditional recipes passed down through generations, using only the finest ingredients.
              </p>
              <p className="font-handwritten text-xl text-primary mb-8 italic">
                "Every jar tells a story, every bite brings you home." - Nonna Maria
              </p>
              <Link href="/about">
                <Button size="lg" data-testid="button-read-full-story">
                  Read Our Full Story
                </Button>
              </Link>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src={familyWorkingImage}
                alt="Maria and Giuseppe working in the kitchen"
                className="rounded-md shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-4" data-testid="text-categories-title">
              Shop by Category
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Sauces', 'Meats', 'Pasta', 'Gift Boxes'].map((category) => (
              <Link key={category} href={`/products?category=${category}`}>
                <Card className="hover-elevate active-elevate-2 h-full" data-testid={`card-category-${category.toLowerCase().replace(/\s/g, '-')}`}>
                  <CardContent className="p-8 text-center">
                    <h3 className="font-serif text-2xl font-semibold mb-2">{category}</h3>
                    <p className="text-muted-foreground">Explore our selection</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16 sm:py-20 bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-4" data-testid="text-testimonials-title">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Anna P.',
                text: 'The marinara sauce tastes just like my grandmother used to make in Naples. Absolutely authentic!',
                rating: 5,
              },
              {
                name: 'Michael R.',
                text: "I've been a customer for 10 years. Maria and Giuseppe's products are the best in Brooklyn.",
                rating: 5,
              },
              {
                name: 'Sofia M.',
                text: 'The gift box was perfect for my parents. They loved every single item!',
                rating: 5,
              },
            ].map((testimonial, idx) => (
              <Card key={idx} className="p-6" data-testid={`card-testimonial-${idx}`}>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold">{testimonial.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-12 bg-accent">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: 'Authentic Ingredients', text: 'Traditional recipes from Italy' },
              { icon: Shield, title: 'Family Recipes', text: 'Passed down for generations' },
              { icon: Truck, title: 'Refrigerated Shipping', text: 'Safe delivery nationwide' },
              { icon: Star, title: 'Secure Checkout', text: 'Protected payments' },
            ].map((item, idx) => (
              <div key={idx} className="text-center" data-testid={`trust-signal-${idx}`}>
                <item.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
