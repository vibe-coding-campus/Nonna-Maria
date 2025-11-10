import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import familyWorkingImage from '@assets/generated_images/Family_working_together_photo_bddb28f9.png';
import traditionalCookingImage from '@assets/generated_images/Traditional_cooking_method_photo_afc69dc9.png';
import heroImage from '@assets/generated_images/Maria_and_Giuseppe_hero_image_f28949bb.png';

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroImage})`,
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white mb-6" data-testid="text-about-hero-title">
            Our Story
          </h1>
          <p className="text-xl sm:text-2xl text-white" data-testid="text-about-hero-subtitle">
            A Journey from Italy to Brooklyn
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6" data-testid="text-story-section-1">
              From the Heart of Italy
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Maria and Giuseppe Rossi left their small village in Tuscany over 40 years ago with nothing but their cherished family recipes and a dream of sharing authentic Italian flavors with America. What started as a small kitchen in their Brooklyn apartment has grown into a beloved specialty food store that has served the community for 15 years.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Every product we create is made with the same care and attention that Maria learned from her grandmother, Nonna Rosa, who ran a small trattoria in Tuscany for over 50 years. Giuseppe brings his expertise in traditional Italian butchery and sausage-making, skills passed down through four generations of his family.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
              <img
                src={familyWorkingImage}
                alt="Maria and Giuseppe working together"
                className="rounded-md shadow-lg w-full"
              />
              <img
                src={traditionalCookingImage}
                alt="Traditional Italian cooking methods"
                className="rounded-md shadow-lg w-full"
              />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6 mt-12" data-testid="text-story-section-2">
              Traditional Methods, Authentic Taste
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              We believe that the best food cannot be rushed. Our sauces simmer for hours, just as they would in a traditional Italian kitchen. Our pasta is made fresh daily using semolina flour imported directly from Italy. Our meats are prepared using time-honored techniques that ensure authentic flavor and quality.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              We source our ingredients carefully, working with small farms and importers who share our commitment to quality. San Marzano tomatoes from Campania, extra virgin olive oil from Tuscany, aged Parmigiano-Reggiano from Emilia-Romagna – every ingredient is chosen to bring you the true taste of Italy.
            </p>

            <Card className="bg-accent p-8 my-12">
              <p className="font-handwritten text-2xl text-primary italic text-center" data-testid="text-nonna-quote">
                "Cooking is love made visible. When you share food made with your hands and heart, you share a piece of yourself."
              </p>
              <p className="text-center mt-4 text-muted-foreground">- Nonna Maria</p>
            </Card>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6 mt-12" data-testid="text-story-section-3">
              A Family Business
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              After 15 years in our Brooklyn storefront, we're facing new challenges with rising rents and changing neighborhoods. But we're not giving up on our dream. By bringing our products online, we hope to reach more people who appreciate authentic, handcrafted Italian food made with love.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              When you order from us, you're not just buying food – you're becoming part of our extended family. You're helping us continue a tradition that spans generations and continents. And you're ensuring that these authentic recipes and techniques won't be lost to time.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 sm:py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-12 text-center" data-testid="text-timeline-title">
            Our Journey
          </h2>

          <div className="space-y-8">
            {[
              { year: '1980', title: 'The Beginning', description: 'Maria and Giuseppe arrive in Brooklyn from Tuscany, bringing their family recipes and culinary traditions.' },
              { year: '2008', title: 'Opening Our Store', description: 'After years of perfecting our recipes, we open our specialty food store in Brooklyn, serving the community with authentic Italian products.' },
              { year: '2015', title: 'Community Recognition', description: 'Named "Best Italian Specialty Shop" by Brooklyn Magazine. Our customer base grows as word spreads about our authentic flavors.' },
              { year: '2023', title: 'Adapting and Growing', description: 'Facing rising costs and changing neighborhoods, we expand online to reach customers across the country who crave authentic Italian food.' },
              { year: 'Today', title: 'Our Commitment', description: 'We remain dedicated to traditional methods, quality ingredients, and bringing the authentic taste of Italy to your table.' },
            ].map((milestone, idx) => (
              <div key={idx} className="flex gap-6" data-testid={`timeline-${idx}`}>
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center">
                    <span className="font-bold text-primary-foreground">{milestone.year}</span>
                  </div>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="font-serif text-2xl font-semibold mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Love Section */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-12 text-center" data-testid="text-testimonials-title">
            What Our Customers Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                name: 'Anna Petrova',
                text: 'I grew up in Naples, and I can honestly say that Maria\'s marinara sauce tastes exactly like what my nonna used to make. It brings tears to my eyes every time I taste it. This is the real deal.',
                rating: 5,
              },
              {
                name: 'Michael Rodriguez',
                text: 'I\'ve been a loyal customer for 10 years. The quality never wavers, and Maria and Giuseppe treat everyone like family. Their sausages are the best I\'ve ever had outside of Italy.',
                rating: 5,
              },
              {
                name: 'Sofia Martinez',
                text: 'I ordered the gift box for my parents\' anniversary. They absolutely loved it! Every item was beautifully packaged and tasted amazing. Will definitely order again.',
                rating: 5,
              },
              {
                name: 'James Chen',
                text: 'As someone who travels to Italy frequently, I can confirm that Nonna Maria\'s products are as authentic as anything you\'d find in a small Italian village. Exceptional quality.',
                rating: 5,
              },
              {
                name: 'Isabella Romano',
                text: 'The fresh pasta is incredible! You can taste the difference that handmade quality makes. And the pesto sauce is perfection – fresh basil, quality olive oil, just like home.',
                rating: 5,
              },
              {
                name: 'David Thompson',
                text: 'I\'m so grateful they\'re now selling online. I moved from Brooklyn to California and thought I\'d never taste their food again. The refrigerated shipping kept everything perfectly fresh.',
                rating: 5,
              },
            ].map((testimonial, idx) => (
              <Card key={idx} className="p-6" data-testid={`testimonial-${idx}`}>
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
    </div>
  );
}
