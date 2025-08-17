import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PropertyCard } from '@/components/PropertyCard';
import { SearchFilters } from '@/components/SearchFilters';
import { Property, PropertyFilters } from '@/types/property';
import { getFeaturedProperties } from '@/services/googleSheets';
import { ArrowRight, Star, Users, Award, Phone } from 'lucide-react';
import karachiHero from '@/assets/karachi-hero.jpg';

const Homepage = () => {
  const [featuredProperties, setFeaturedProperties] = useState<Property[]>([]);
  const [filters, setFilters] = useState<PropertyFilters>({});

  useEffect(() => {
    const loadFeaturedProperties = async () => {
      const properties = await getFeaturedProperties();
      setFeaturedProperties(properties);
    };
    loadFeaturedProperties();
  }, []);

  const handleSearch = () => {
    // Navigate to listings page with filters
    window.location.href = '/listings';
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${karachiHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
            Find Your Dream Home in
            <span className="block bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Gulshan-e-Maymar
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Discover premium properties in Karachi's most sought-after residential area
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-6 shadow-hero" asChild>
              <Link to="/listings">
                Browse Properties
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 bg-white/10 border-white/30 text-white hover:bg-white hover:text-foreground"
              asChild
            >
              <a 
                href="https://wa.me/923001234567?text=Hi, I'm interested in properties in Gulshan-e-Maymar"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone className="mr-2 h-5 w-5" />
                Contact Us
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-16 bg-accent/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">
              Find Your Perfect Property
            </h2>
            <SearchFilters 
              filters={filters}
              onFiltersChange={setFilters}
              onSearch={handleSearch}
            />
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Properties</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Handpicked premium properties in the heart of Gulshan-e-Maymar
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProperties.map((property) => (
              <PropertyCard 
                key={property.id} 
                property={property} 
                featured={true}
              />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" asChild>
              <Link to="/listings">
                View All Properties
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-primary text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <Star className="h-12 w-12 mx-auto opacity-90" />
              <h3 className="text-3xl font-bold">500+</h3>
              <p className="text-white/90">Happy Families</p>
            </div>
            <div className="space-y-4">
              <Users className="h-12 w-12 mx-auto opacity-90" />
              <h3 className="text-3xl font-bold">1000+</h3>
              <p className="text-white/90">Properties Listed</p>
            </div>
            <div className="space-y-4">
              <Award className="h-12 w-12 mx-auto opacity-90" />
              <h3 className="text-3xl font-bold">5+</h3>
              <p className="text-white/90">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Why Choose Gulshan-e-Maymar?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Gulshan-e-Maymar is one of Karachi's most prestigious residential areas, 
              offering modern infrastructure, excellent connectivity, and a peaceful environment 
              perfect for families.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="p-6 text-center hover:shadow-card transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <ArrowRight className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Prime Location</h3>
                  <p className="text-sm text-muted-foreground">
                    Strategic location with easy access to main roads and city center
                  </p>
                </CardContent>
              </Card>
              
              <Card className="p-6 text-center hover:shadow-card transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Star className="h-6 w-6 text-secondary" />
                  </div>
                  <h3 className="font-semibold mb-2">Modern Amenities</h3>
                  <p className="text-sm text-muted-foreground">
                    Schools, hospitals, shopping centers, and parks nearby
                  </p>
                </CardContent>
              </Card>
              
              <Card className="p-6 text-center hover:shadow-card transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Safe Community</h3>
                  <p className="text-sm text-muted-foreground">
                    Secure, gated community with 24/7 security and family-friendly environment
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;