import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Property } from '@/types/property';
import { MapPin, Bed, Bath, Square, Calendar, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PropertyCardProps {
  property: Property;
  featured?: boolean;
}

export const PropertyCard = ({ property, featured = false }: PropertyCardProps) => {
  return (
    <Card className={`group hover:shadow-property transition-all duration-300 transform hover:-translate-y-1 ${featured ? 'ring-2 ring-primary/20' : ''}`}>
      <div className="relative overflow-hidden rounded-t-lg">
        {property.image ? (
          <div className="aspect-video relative">
            <img 
              src={property.image} 
              alt={property.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        ) : (
          <div className="aspect-video bg-gradient-to-br from-real-estate-light-blue to-real-estate-light-green flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <Home className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Property Image</p>
            </div>
          </div>
        )}
        {featured && (
          <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground">
            Featured
          </Badge>
        )}
        {property.price && (
          <Badge className="absolute top-3 right-3 bg-background/90 text-foreground font-semibold">
            {property.price}
          </Badge>
        )}
      </div>
      
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {property.title}
        </h3>
        
        <div className="flex items-center text-muted-foreground mb-3">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{property.location}</span>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
          {property.description}
        </p>
        
        <div className="flex flex-wrap gap-4 mb-4">
          {property.bedrooms && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Bed className="h-4 w-4 mr-1" />
              {property.bedrooms} Bed
            </div>
          )}
          {property.bathrooms && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Bath className="h-4 w-4 mr-1" />
              {property.bathrooms} Bath
            </div>
          )}
          {property.area && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Square className="h-4 w-4 mr-1" />
              {property.area}
            </div>
          )}
        </div>
        
        <div className="flex items-center text-xs text-muted-foreground mb-4">
          <Calendar className="h-3 w-3 mr-1" />
          Published: {new Date(property.publishDate).toLocaleDateString()}
        </div>
      </CardContent>
      
      <CardFooter className="p-6 pt-0 flex gap-2">
        <Button asChild className="flex-1">
          <Link to={`/property/${property.id}`}>
            View Details
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <a 
            href={property.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
};

// Import missing component
import { Home } from 'lucide-react';