import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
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
import { Textarea } from '@/components/ui/textarea';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { insertContactInquirySchema, type InsertContactInquiry } from '@shared/schema';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<InsertContactInquiry>({
    resolver: zodResolver(insertContactInquirySchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    },
  });

  const mutation = useMutation({
    mutationFn: (data: InsertContactInquiry) =>
      apiRequest('POST', '/api/contact', data),
    onSuccess: () => {
      toast({
        title: 'Message Sent!',
        description: 'Thank you for contacting us. We\'ll get back to you soon.',
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to send message. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: InsertContactInquiry) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4" data-testid="text-contact-title">
            Get in Touch
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions about our products or want to place a custom order? We'd love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Send Us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base">Name</FormLabel>
                          <FormControl>
                            <Input {...field} className="text-base" data-testid="input-contact-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base">Email</FormLabel>
                          <FormControl>
                            <Input type="email" {...field} className="text-base" data-testid="input-contact-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base">Phone (Optional)</FormLabel>
                          <FormControl>
                            <Input type="tel" {...field} className="text-base" data-testid="input-contact-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base">Subject</FormLabel>
                          <FormControl>
                            <Input {...field} className="text-base" data-testid="input-contact-subject" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base">Message</FormLabel>
                          <FormControl>
                            <Textarea
                              {...field}
                              rows={6}
                              className="text-base resize-none"
                              data-testid="input-contact-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={mutation.isPending}
                      data-testid="button-submit-contact"
                    >
                      {mutation.isPending ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Visit Our Store</h3>
                    <p className="text-muted-foreground" data-testid="text-store-address">
                      123 Brooklyn Avenue<br />
                      Brooklyn, NY 11201
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Call Us</h3>
                    <a
                      href="tel:+15551234567"
                      className="text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 rounded-md inline-block"
                      data-testid="link-contact-phone"
                    >
                      (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email Us</h3>
                    <a
                      href="mailto:info@nonnamarias.com"
                      className="text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 rounded-md inline-block"
                      data-testid="link-contact-email"
                    >
                      info@nonnamarias.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Store Hours</h3>
                    <div className="text-muted-foreground" data-testid="text-store-hours">
                      <p>Monday - Friday: 9am - 6pm</p>
                      <p>Saturday: 10am - 5pm</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-accent">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3">Custom Orders</h3>
                <p className="text-muted-foreground mb-4">
                  Need something special? We're happy to create custom gift boxes or accommodate large orders for events and special occasions.
                </p>
                <p className="text-muted-foreground">
                  Contact us with your requirements and we'll do our best to make it happen!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl font-bold mb-8 text-center" data-testid="text-faq-title">
            Frequently Asked Questions
          </h2>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="shipping">
              <AccordionTrigger className="text-lg font-semibold" data-testid="accordion-shipping">
                How does shipping work?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                We ship nationwide using refrigerated packaging to ensure freshness. Standard shipping is $9.99, while refrigerated shipping (for perishable items like meats and fresh pasta) is $24.99. Orders typically arrive within 3-5 business days.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="storage">
              <AccordionTrigger className="text-lg font-semibold" data-testid="accordion-storage">
                How should I store the products?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Each product includes specific storage instructions. Generally, our sauces can be stored in a cool, dry place until opened, then refrigerated. Fresh pasta and meats should be refrigerated immediately upon arrival. All our products include detailed storage and preparation instructions.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="returns">
              <AccordionTrigger className="text-lg font-semibold" data-testid="accordion-returns">
                What is your return policy?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Your satisfaction is our priority! If you're not completely satisfied with your order, please contact us within 7 days of delivery. We'll work with you to make it right, whether that's a replacement, refund, or store credit.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="ingredients">
              <AccordionTrigger className="text-lg font-semibold" data-testid="accordion-ingredients">
                Where do you source your ingredients?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                We source our ingredients from small farms and importers who share our commitment to quality. Many ingredients, like our San Marzano tomatoes, extra virgin olive oil, and aged Parmigiano-Reggiano, are imported directly from Italy. We work with trusted suppliers to ensure authenticity and freshness.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="custom">
              <AccordionTrigger className="text-lg font-semibold" data-testid="accordion-custom">
                Can I place a custom order?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Absolutely! We love creating custom gift boxes and accommodating special requests for events, corporate gifts, or special occasions. Contact us with your requirements and we'll work with you to create something perfect. Custom orders typically require 5-7 business days for preparation.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="allergens">
              <AccordionTrigger className="text-lg font-semibold" data-testid="accordion-allergens">
                Do you have allergen information?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Yes! Each product page includes a complete ingredients list. Common allergens in our products include wheat (pasta), dairy (cheese, some sauces), and tree nuts (pesto). If you have specific allergen concerns, please contact us and we'll provide detailed information about any product.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}
