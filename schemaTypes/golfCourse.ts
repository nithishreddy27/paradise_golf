export default {
  name: "golfCourse",
  title: "Golf Course",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Course Name",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "location",
      title: "Location",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "image",
      title: "Course Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "holes",
      title: "Number of Holes",
      type: "number",
      validation: (Rule: any) => Rule.required().min(9).max(18),
    },
    {
      name: "par",
      title: "Par",
      type: "number",
      validation: (Rule: any) => Rule.required().min(60).max(75),
    },
    {
      name: "length",
      title: "Length (yards)",
      type: "number",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "difficulty",
      title: "Difficulty Level",
      type: "string",
      options: {
        list: [
          { title: "Easy", value: "Easy" },
          { title: "Moderate", value: "Moderate" },
          { title: "Challenging", value: "Challenging" },
          { title: "Expert", value: "Expert" },
        ],
        layout: "radio",
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "rating",
      title: "Course Rating",
      type: "number",
      validation: (Rule: any) => Rule.required().min(0).max(5),
    },
    {
      name: "amenities",
      title: "Amenities",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "membershipTiers",
      title: "Membership Tiers",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "name",
              title: "Tier Name",
              type: "string",
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: "annualFee",
              title: "Annual Fee ($)",
              type: "number",
              validation: (Rule: any) => Rule.required().min(0),
            },
            {
              name: "monthlyFee",
              title: "Monthly Fee ($)",
              type: "number",
              validation: (Rule: any) => Rule.required().min(0),
            },
            {
              name: "features",
              title: "Features",
              type: "array",
              of: [{ type: "string" }],
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: "recommended",
              title: "Recommended Tier",
              type: "boolean",
              description: "Mark this as the recommended membership option",
            },
          ],
        },
      ],
      validation: (Rule: any) => Rule.required().min(1),
    },
  ],
}
