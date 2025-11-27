"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

interface SearchFiltersProps {
  onSearch: (query: string) => void
  onFilterChange: (filters: {
    difficulty: string[]
    priceRange: [number, number] | null
  }) => void
}

export function SearchFilters({ onSearch, onFilterChange }: SearchFiltersProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [difficulty, setDifficulty] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<"all" | "under10k" | "10k-20k" | "over20k">("all")

  const difficulties = ["Easy", "Moderate", "Challenging", "Expert"]

  const handleDifficultyChange = (diff: string, checked: boolean) => {
    const newDifficulty = checked ? [...difficulty, diff] : difficulty.filter((d) => d !== diff)
    setDifficulty(newDifficulty)
    applyFilters(newDifficulty, priceRange)
  }

  const handlePriceRangeChange = (range: typeof priceRange) => {
    setPriceRange(range)
    applyFilters(difficulty, range)
  }

  const applyFilters = (diff: string[], price: typeof priceRange) => {
    let priceRangeValue: [number, number] | null = null

    if (price === "under10k") priceRangeValue = [0, 10000]
    else if (price === "10k-20k") priceRangeValue = [10000, 20000]
    else if (price === "over20k") priceRangeValue = [20000, 100000]

    onFilterChange({
      difficulty: diff,
      priceRange: priceRangeValue,
    })
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    onSearch(value)
  }

  const clearFilters = () => {
    setSearchQuery("")
    setDifficulty([])
    setPriceRange("all")
    onSearch("")
    onFilterChange({ difficulty: [], priceRange: null })
  }

  const hasActiveFilters = difficulty.length > 0 || priceRange !== "all" || searchQuery !== ""

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <Label className="text-sm font-semibold mb-3 block">Difficulty Level</Label>
        <div className="space-y-2">
          {difficulties.map((diff) => (
            <div key={diff} className="flex items-center space-x-2">
              <Checkbox
                id={`diff-${diff}`}
                checked={difficulty.includes(diff)}
                onCheckedChange={(checked) => handleDifficultyChange(diff, checked as boolean)}
              />
              <label htmlFor={`diff-${diff}`} className="text-sm cursor-pointer">
                {diff}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Label className="text-sm font-semibold mb-3 block">Annual Fee Range</Label>
        <div className="space-y-2">
          {[
            { value: "all", label: "All Prices" },
            { value: "under10k", label: "Under $10,000" },
            { value: "10k-20k", label: "$10,000 - $20,000" },
            { value: "over20k", label: "Over $20,000" },
          ].map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <Checkbox
                id={`price-${option.value}`}
                checked={priceRange === option.value}
                onCheckedChange={() => handlePriceRangeChange(option.value as typeof priceRange)}
              />
              <label htmlFor={`price-${option.value}`} className="text-sm cursor-pointer">
                {option.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <Button onClick={clearFilters} variant="outline" className="w-full gap-2 bg-transparent">
          <X className="h-4 w-4" />
          Clear All Filters
        </Button>
      )}
    </div>
  )

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search courses by name or location..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Mobile Filter Sheet */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden bg-transparent">
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>Refine your course search</SheetDescription>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Filters */}
      <Card className="hidden md:block">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <FilterContent />
        </CardContent>
      </Card>
    </div>
  )
}
