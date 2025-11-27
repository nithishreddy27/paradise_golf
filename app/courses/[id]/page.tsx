"use client"

import { useEffect, useState } from "react"
import { use } from "react"
import { useRouter } from "next/navigation"
import { type GolfCourse, fetchCourseById } from "@/lib/sanity"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, MapPin, Star, CheckCircle2, Sparkles, Loader2 } from "lucide-react"
import Link from "next/link"

export default function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [course, setCourse] = useState<GolfCourse | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCourse = async () => {
      setLoading(true)
      const foundCourse = await fetchCourseById(resolvedParams.id)
      setCourse(foundCourse)
      setLoading(false)
    }
    fetchCourse()
  }, [resolvedParams.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Course not found</h2>
          <Link href="/">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </div>
    )
  }

  const difficultyColor = {
    Easy: "bg-green-500/10 text-green-500 border-green-500/20",
    Moderate: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    Challenging: "bg-orange-500/10 text-orange-500 border-orange-500/20",
    Expert: "bg-red-500/10 text-red-500 border-red-500/20",
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Courses
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Image */}
      <div className="relative h-64 md:h-96 overflow-hidden">
        <img src={course.imageUrl || "/placeholder.svg"} alt={course.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 pb-6">
          <Badge className={`${difficultyColor[course.difficulty]} mb-3`}>{course.difficulty}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-balance">{course.name}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              {course.location}
            </span>
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
              {course.rating} Rating
            </span>
          </div>
        </div>
      </div>

      {/* Course Details */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Details */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Course Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-muted-foreground">Holes</div>
                    <div className="text-lg font-semibold">{course.holes}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Par</div>
                    <div className="text-lg font-semibold">{course.par}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Length</div>
                    <div className="text-lg font-semibold">{course.length.toLocaleString()}'</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Difficulty</div>
                    <div className="text-lg font-semibold">{course.difficulty}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Amenities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {course.amenities.map((amenity) => (
                    <Badge key={amenity} variant="secondary">
                      {amenity}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">About This Course</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{course.description}</p>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Membership Tiers */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Membership Tiers</h2>
              <p className="text-muted-foreground">Choose the membership level that best fits your lifestyle</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {course.membershipTiers.map((tier) => (
                <Card
                  key={tier._id}
                  className={tier.recommended ? "border-primary shadow-lg shadow-primary/10 relative" : ""}
                >
                  {tier.recommended && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="gap-1 bg-primary text-primary-foreground">
                        <Sparkles className="h-3 w-3" />
                        Recommended
                      </Badge>
                    </div>
                  )}

                  <CardHeader>
                    <CardTitle className="text-xl">{tier.name}</CardTitle>
                    <CardDescription>
                      <div className="mt-2">
                        <div className="text-3xl font-bold text-foreground">${tier.annualFee.toLocaleString()}</div>
                        <div className="text-xs">per year</div>
                        <div className="mt-1 text-xs text-muted-foreground">or ${tier.monthlyFee}/month</div>
                      </div>
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <ul className="space-y-2.5">
                      {tier.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button className="w-full mt-6" variant={tier.recommended ? "default" : "outline"}>
                      Select {tier.name}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
