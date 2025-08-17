import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PropertyFilters } from '@/types/property';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';

interface SearchFiltersProps {
  filters: PropertyFilters;
  onFiltersChange: (filters: PropertyFilters) => void;
  onSearch: () => void;
}

export const SearchFilters = ({ filters, onFiltersChange, onSearch }: SearchFiltersProps) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleLocationChange = (location: string) => {
    onFiltersChange({ ...filters, location: location === 'all' ? undefined : location });
  };

  const handleBedroomsChange = (bedrooms: string) => {
    onFiltersChange({ ...filters, bedrooms: bedrooms === 'all' ? undefined : parseInt(bedrooms) });
  };

  const handleSortChange = (sortBy: string) => {
    onFiltersChange({ ...filters, sortBy: sortBy as PropertyFilters['sortBy'] });
  };

  return (
    <Card className="p-6 bg-gradient-card border-0 shadow-card">
      <div className="space-y-4">
        {/* Main Search */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search properties in Gulshan-e-Maymar..."
              className="pl-10"
            />
          </div>
          <Button onClick={onSearch} className="px-6">
            Search
          </Button>
        </div>

        {/* Quick Filters */}
        <div className="flex flex-wrap gap-4">
          <Select onValueChange={handleLocationChange} defaultValue="all">
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              <SelectItem value="Gulshan-e-Maymar Block 11">Block 11</SelectItem>
              <SelectItem value="Gulshan-e-Maymar Block 12">Block 12</SelectItem>
              <SelectItem value="Gulshan-e-Maymar Block 13">Block 13</SelectItem>
              <SelectItem value="Gulshan-e-Maymar Block 14">Block 14</SelectItem>
              <SelectItem value="Gulshan-e-Maymar Block 15">Block 15</SelectItem>
              <SelectItem value="Gulshan-e-Maymar Block 16">Block 16</SelectItem>
              <SelectItem value="Gulshan-e-Maymar Block 17">Block 17</SelectItem>
              <SelectItem value="Gulshan-e-Maymar Block 18">Block 18</SelectItem>
              <SelectItem value="Gulshan-e-Maymar Block 19">Block 19</SelectItem>
              <SelectItem value="Gulshan-e-Maymar Block 20">Block 20</SelectItem>
            </SelectContent>
          </Select>

          <Select onValueChange={handleBedroomsChange} defaultValue="all">
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Bedrooms" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Bedrooms</SelectItem>
              <SelectItem value="1">1 Bedroom</SelectItem>
              <SelectItem value="2">2 Bedrooms</SelectItem>
              <SelectItem value="3">3 Bedrooms</SelectItem>
              <SelectItem value="4">4 Bedrooms</SelectItem>
              <SelectItem value="5">5 Bedrooms</SelectItem>
              <SelectItem value="6">6+ Bedrooms</SelectItem>
            </SelectContent>
          </Select>

          <Select onValueChange={handleSortChange} defaultValue="publishDate">
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="publishDate">Latest First</SelectItem>
              <SelectItem value="price">Price</SelectItem>
              <SelectItem value="title">Name A-Z</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-2"
          >
            <SlidersHorizontal className="h-4 w-4" />
            {showAdvanced ? 'Hide' : 'More'} Filters
          </Button>
        </div>

        {/* Advanced Filters */}
        {showAdvanced && (
          <div className="border-t pt-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Price Range</label>
                <div className="flex gap-2">
                  <Input placeholder="Min Price" />
                  <Input placeholder="Max Price" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Area</label>
                <div className="flex gap-2">
                  <Input placeholder="Min Area" />
                  <Input placeholder="Max Area" />
                </div>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Reset Filters</Button>
              <Button size="sm">Apply Filters</Button>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};