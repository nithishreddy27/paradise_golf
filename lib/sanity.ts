// Sanity.io API configuration and utilities
import { createClient } from "next-sanity"

export const SANITY_CONFIG = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ? process.env.NEXT_PUBLIC_SANITY_PROJECT_ID :  "6ohnt3eg" ,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ? process.env.NEXT_PUBLIC_SANITY_DATASET : "production",
  apiVersion: "2024-01-01",
  useCdn: true,
}

// Create the Sanity client
export const sanityClient = createClient(SANITY_CONFIG)

export interface MembershipTier {
  _id: string
  name: string
  annualFee: number
  monthlyFee: number
  features: string[]
  recommended?: boolean
}

export interface GolfCourse {
  _id: string
  name: string
  location: string
  description: string
  imageUrl: string
  holes: number
  par: number
  length: number
  difficulty: "Easy" | "Moderate" | "Challenging" | "Expert"
  membershipTiers: MembershipTier[]
  amenities: string[]
  rating: number
}

// GROQ queries for Sanity.io
const COURSES_QUERY = `*[_type == "golfCourse"] {
  _id,
  name,
  location,
  description,
  "imageUrl": image.asset->url,
  holes,
  par,
  length,
  difficulty,
  rating,
  amenities,
  membershipTiers[] {
    _key,
    name,
    annualFee,
    monthlyFee,
    features,
    recommended
  }
}`

const COURSE_BY_ID_QUERY = `*[_type == "golfCourse" && _id == $id][0] {
  _id,
  name,
  location,
  description,
  "imageUrl": image.asset->url,
  holes,
  par,
  length,
  difficulty,
  rating,
  amenities,
  membershipTiers[] {
    _key,
    name,
    annualFee,
    monthlyFee,
    features,
    recommended
  }
}`

// Fetch all courses from Sanity
export async function fetchCourses(): Promise<GolfCourse[]> {
  try {
    const courses = await sanityClient.fetch<GolfCourse[]>(COURSES_QUERY)
    return courses
  } catch (error) {
    console.error("Error fetching courses from Sanity:", error)
    return []
  }
}

// Fetch a single course by ID
export async function fetchCourseById(id: string): Promise<GolfCourse | null> {
  try {
    const course = await sanityClient.fetch<GolfCourse>(COURSE_BY_ID_QUERY, { id })
    return course
  } catch (error) {
    console.error("Error fetching course from Sanity:", error)
    return null
  }
}

// Search courses by query string
export async function searchCourses(query: string): Promise<GolfCourse[]> {
  const courses = await fetchCourses()
  const lowerQuery = query.toLowerCase()

  return courses.filter(
    (course) =>
      course.name.toLowerCase().includes(lowerQuery) ||
      course.location.toLowerCase().includes(lowerQuery) ||
      course.description.toLowerCase().includes(lowerQuery),
  )
}

// Filter courses by difficulty and price range
export function filterCourses(
  courses: GolfCourse[],
  filters: {
    difficulty?: string[]
    priceRange?: [number, number]
  },
): GolfCourse[] {
  let filtered = [...courses]

  if (filters.difficulty && filters.difficulty.length > 0) {
    filtered = filtered.filter((course) => filters.difficulty!.includes(course.difficulty))
  }

  if (filters.priceRange) {
    const [min, max] = filters.priceRange
    filtered = filtered.filter((course) => {
      const lowestAnnualFee = Math.min(...course.membershipTiers.map((t) => t.annualFee))
      return lowestAnnualFee >= min && lowestAnnualFee <= max
    })
  }

  return filtered
}
