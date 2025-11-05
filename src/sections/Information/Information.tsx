import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Car, Coffee, Home, Trees, Users, Waves, Wifi, Wind } from 'lucide-react';

const features = [
  { icon: Waves, label: 'Ocean View', color: 'text-primary' },
  { icon: Wifi, label: 'High-Speed WiFi', color: 'text-primary' },
  { icon: Users, label: 'Sleeps 8', color: 'text-primary' },
  { icon: Home, label: '4 Bedrooms', color: 'text-primary' },
  { icon: Car, label: 'Free Parking', color: 'text-primary' },
  { icon: Wind, label: 'Air Conditioning', color: 'text-primary' },
  { icon: Coffee, label: 'Full Kitchen', color: 'text-primary' },
  { icon: Trees, label: 'Private Garden', color: 'text-primary' },
];

const Information = () => {
  return (
    <section id="information">
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Description Section with decorative element */}
        <div className="relative mb-10">
          <div className="absolute -top-8 -left-8 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-accent/5 rounded-full blur-3xl" />

          <Card className="relative p-10 md:p-16 bg-card shadow-elegant animate-scale-in border-border/50 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="relative">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-1 w-12 bg-gradient-to-r from-primary to-accent rounded-full" />
                <h2 className="text-4xl md:text-5xl font-bold text-foreground">About the Villa</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-5 text-lg text-justify leading-relaxed">
                  <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-2 first-letter:float-left">
                    Welcome to Villa Serenity, an exquisite retreat where luxury meets tranquility.
                    Perched on a hillside with breathtaking ocean views, this stunning property
                    offers the perfect escape for families and groups seeking an unforgettable
                    vacation experience.
                  </p>
                  <p>
                    Our thoughtfully designed villa features four spacious bedrooms, each with
                    en-suite bathrooms and premium linens. The open-concept living area seamlessly
                    blends indoor and outdoor spaces, with floor-to-ceiling windows framing the
                    magnificent seascape.
                  </p>
                  <p>
                    The gourmet kitchen is fully equipped with high-end appliances, ideal for
                    preparing meals with fresh local ingredients. Whether you're lounging by the
                    pool, dining al fresco on the terrace, or exploring nearby beaches and
                    attractions, Villa Serenity provides the ultimate setting for creating lasting
                    memories.
                  </p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-6 bg-background/50 backdrop-blur border-primary/20 hover:border-primary/40 transition-all hover:scale-105">
                    <div className="text-4xl font-bold text-primary mb-2">4</div>
                    <div className="text-sm text-muted-foreground">Bedrooms</div>
                  </Card>
                  <Card className="p-6 bg-background/50 backdrop-blur border-primary/20 hover:border-primary/40 transition-all hover:scale-105">
                    <div className="text-4xl font-bold text-primary mb-2">8</div>
                    <div className="text-sm text-muted-foreground">Guests</div>
                  </Card>
                  <Card className="p-6 bg-background/50 backdrop-blur border-accent/20 hover:border-accent/40 transition-all hover:scale-105">
                    <div className="text-4xl font-bold text-accent mb-2">∞</div>
                    <div className="text-sm text-muted-foreground">Pool View</div>
                  </Card>
                  <Card className="p-6 bg-background/50 backdrop-blur border-accent/20 hover:border-accent/40 transition-all hover:scale-105">
                    <div className="text-4xl font-bold text-accent mb-2">5★</div>
                    <div className="text-sm text-muted-foreground">Luxury</div>
                  </Card>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Features Section */}
        <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Amenities & Features
            </h3>
            <p className="text-muted-foreground text-lg">Everything you need for a perfect stay</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="group relative p-8 bg-gradient-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 cursor-default border-border/50 overflow-hidden animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative flex flex-col items-center gap-4 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300 group-hover:scale-110 transform">
                      <Icon
                        className="w-8 h-8 text-primary transition-transform group-hover:scale-110"
                        strokeWidth={2}
                      />
                    </div>
                    <span className="text-base font-semibold text-foreground">{feature.label}</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Enhanced Call to Action */}
        <div className="mt-20 relative">
          <Card className="p-12 md:p-16 bg-gradient-to-br from-card via-card to-primary/5 shadow-elegant border-border/50 text-center overflow-hidden">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />

            <div className="relative">
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                Ready to Experience Paradise?
              </h3>
              <p className="text-muted-foreground mb-8 text-lg max-w-2xl mx-auto">
                Book your dream vacation today and discover why Villa Serenity is the perfect
                destination for creating unforgettable memories.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="px-10 py-7 text-lg font-semibold shadow-elegant hover:scale-105 transition-transform"
                >
                  Book Your Stay
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  className="px-10 py-7 text-lg font-semibold shadow-soft hover:shadow-elegant hover:scale-105 transition-all"
                >
                  View Gallery
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Information;
