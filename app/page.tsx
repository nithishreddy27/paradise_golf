"use client"

import { useEffect, useState } from "react"
import { type GolfCourse, fetchCourses, filterCourses } from "@/lib/sanity"
import { CourseCard } from "@/components/course-card"
import { SearchFilters } from "@/components/search-filters"
import { Badge } from "@/components/ui/badge"
import { Trophy, Loader2 } from "lucide-react"

export default function HomePage() {
  const [courses, setCourses] = useState<GolfCourse[]>([])
  const [filteredCourses, setFilteredCourses] = useState<GolfCourse[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<{
    difficulty: string[]
    priceRange: [number, number] | null
  }>({
    difficulty: [],
    priceRange: null,
  })

  useEffect(() => {
    loadCourses()
  }, [])

  useEffect(() => {
    applyFiltersAndSearch()
  }, [courses, filters, searchQuery])

  const loadCourses = async () => {
    setLoading(true)
    try {
      const data = await fetchCourses()
      setCourses(data)
      setFilteredCourses(data)
    } catch (error) {
      console.error("Error loading courses:", error)
    } finally {
      setLoading(false)
    }
  }

  const applyFiltersAndSearch = () => {
    let result = [...courses]

    // Apply search
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase()
      result = result.filter(
        (course) =>
          course.name.toLowerCase().includes(lowerQuery) ||
          course.location.toLowerCase().includes(lowerQuery) ||
          course.description.toLowerCase().includes(lowerQuery),
      )
    }

    // Apply filters
    result = filterCourses(result, filters)

    setFilteredCourses(result)
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Trophy className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Paradise Golf</h1>
                <p className="text-xs text-muted-foreground">Member Rates & Courses</p>
              </div>
            </div>
            
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-card/50 to-background">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-balance">
              Discover Your Perfect Golf Membership
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Explore exclusive member rates at Paradise Golf's premier championship courses. Find the perfect
              membership tier for your lifestyle.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* Sidebar Filters */}
          <aside>
            <SearchFilters onSearch={handleSearch} onFilterChange={handleFilterChange} />
          </aside>

          {/* Course Grid */}
          <main>
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">
                  {filteredCourses.length} {filteredCourses.length === 1 ? "Course" : "Courses"} Found
                </h3>
                <p className="text-sm text-muted-foreground">
                  Showing {filteredCourses.length} of {courses.length} total courses
                </p>
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : filteredCourses.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed py-12 text-center">
                <Trophy className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <h3 className="text-lg font-semibold mb-2">No courses found</h3>
                <p className="text-sm text-muted-foreground max-w-sm">
                  Try adjusting your search or filters to find more courses
                </p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredCourses.map((course,index) => (
                  <CourseCard key={index} course={course} />
                ))}
              </div>
            )}
          </main>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 border-t bg-card/30">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">© Vineeth Godishalla</p>

          </div>
        </div>
      </footer>
    </div>
  )
}
