"use client"

import type { GolfCourse } from "@/lib/sanity"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, TrendingUp, Star } from "lucide-react"
import Link from "next/link"

interface CourseCardProps {
  course: GolfCourse
}

export function CourseCard({ course }: CourseCardProps) {
  const lowestPrice = Math.min(...course.membershipTiers.map((t) => t.annualFee))

  const difficultyColor = {
    Easy: "bg-green-500/10 text-green-500 border-green-500/20",
    Moderate: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    Challenging: "bg-orange-500/10 text-orange-500 border-orange-500/20",
    Expert: "bg-red-500/10 text-red-500 border-red-500/20",
  }

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg hover:shadow-primary/10 hover:border-primary/50">
      <div className="relative h-48 overflow-hidden">
        <img
          src={course.imageUrl || "/placeholder.svg"}
          alt={course.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-xs font-medium backdrop-blur-sm">
          <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
          <span>{course.rating}</span>
        </div>
        <Badge className={`absolute bottom-3 left-3 ${difficultyColor[course.difficulty]}`}>{course.difficulty}</Badge>
      </div>

      <CardHeader>
        <CardTitle className="text-xl">{course.name}</CardTitle>
        <CardDescription className="flex items-center gap-1.5 text-sm">
          <MapPin className="h-3.5 w-3.5" />
          {course.location}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>

        <div className="grid grid-cols-3 gap-2 rounded-lg bg-muted/50 p-3 text-center">
          <div>
            <div className="text-xs text-muted-foreground">Holes</div>
            <div className="text-sm font-semibold">{course.holes}</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Par</div>
            <div className="text-sm font-semibold">{course.par}</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Length</div>
            <div className="text-sm font-semibold">{course.length.toLocaleString()}'</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {course.amenities.slice(0, 3).map((amenity) => (
            <Badge key={amenity} variant="secondary" className="text-xs">
              {amenity}
            </Badge>
          ))}
          {course.amenities.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{course.amenities.length - 3} more
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between border-t pt-4">
          <div>
            <div className="text-xs text-muted-foreground">From</div>
            <div className="text-lg font-bold text-primary">
              ${lowestPrice.toLocaleString()}
              <span className="text-sm font-normal text-muted-foreground">/year</span>
            </div>
          </div>
          <Link href={`/courses/${course._id}`}>
            <Button className="gap-2">
              View Rates
              <TrendingUp className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
