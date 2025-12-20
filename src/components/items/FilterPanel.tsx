"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ITEM_CATEGORIES, ITEM_STATUSES } from "@/lib/constants";
import type { ItemCategory, ItemStatus } from "@/lib/types";

type Filters = {
  query: string;
  category: ItemCategory | "all";
  status: ItemStatus | "all";
};

type FilterPanelProps = {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
};

export function FilterPanel({ filters, onFilterChange }: FilterPanelProps) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, query: e.target.value });
  };

  const handleCategoryChange = (value: ItemCategory | "all") => {
    onFilterChange({ ...filters, category: value });
  };

  const handleStatusChange = (value: ItemStatus | "all") => {
    onFilterChange({ ...filters, status: value });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Filter Items</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="search">Keyword Search</Label>
          <Input
            id="search"
            placeholder="e.g., wallet, keys..."
            value={filters.query}
            onChange={handleInputChange}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select
            value={filters.category}
            onValueChange={handleCategoryChange}
          >
            <SelectTrigger id="category">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {ITEM_CATEGORIES.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select value={filters.status} onValueChange={handleStatusChange}>
            <SelectTrigger id="status">
              <SelectValue placeholder="Select a status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {ITEM_STATUSES.map((stat) => (
                <SelectItem key={stat.value} value={stat.value}>
                  {stat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
