# Sanity.io Setup Guide for Paradise Golf

This guide will help you set up Sanity.io as the backend CMS for the Paradise Golf member rates application.

## Prerequisites

- A Sanity.io account (sign up at https://www.sanity.io)
- Node.js installed on your system

## Step 1: Create a Sanity Project

1. Install Sanity CLI globally:
   \`\`\`bash
   npm install -g @sanity/cli
   \`\`\`

2. Initialize a new Sanity project in a separate directory:
   \`\`\`bash
   sanity init
   \`\`\`

3. Follow the prompts:
   - Login to your Sanity account
   - Create a new project or select an existing one
   - Choose a dataset name (e.g., "production")
   - Select a project template (choose "Clean project")

## Step 2: Configure the Schema

1. Copy the schema files from the `sanity-schema` folder to your Sanity project's `schemas` directory

2. Update your Sanity project's `sanity.config.ts` to include the schema:
   \`\`\`typescript
   import {defineConfig} from 'sanity'
   import {deskTool} from 'sanity/desk'
   import {schemaTypes} from './schemas'

   export default defineConfig({
   name: 'default',
   title: 'Paradise Golf',
   projectId: '6ohnt3eg',
   dataset: 'production',
   plugins: [deskTool()],
   schema: {
   types: schemaTypes,
   },
   })
   \`\`\`

## Step 3: Add Environment Variables

1. Get your Sanity project ID from the Sanity dashboard or from your `sanity.config.ts`

2. Add these environment variables to your Next.js project:
   \`\`\`
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
   NEXT_PUBLIC_SANITY_DATASET=production
   \`\`\`

## Step 4: Start Sanity Studio

1. In your Sanity project directory, run:
   \`\`\`bash
   sanity dev
   \`\`\`

2. This will start Sanity Studio at `http://localhost:3333`

## Step 5: Add Golf Course Content

1. Open Sanity Studio in your browser
2. Click "Golf Course" to create a new course
3. Fill in all the required fields:
   - Course Name
   - Location
   - Description
   - Upload an image
   - Holes, Par, Length
   - Difficulty level
   - Rating
   - Amenities (add multiple)
   - Membership Tiers (add at least one, mark one as recommended)

4. Click "Publish" to save

5. Repeat to add 2-3 courses for your demo

## Step 6: Configure CORS

1. Go to your Sanity project dashboard: https://www.sanity.io/manage
2. Navigate to Settings > API
3. Add your Next.js development URL (e.g., `http://localhost:3000`) to the CORS origins
4. Also add your production URL when you deploy

## Step 7: Test the Integration

1. Make sure your environment variables are set
2. Restart your Next.js development server
3. The app should now fetch data directly from Sanity.io!

## Sample Data Structure

Here's an example of what a Golf Course document should look like in Sanity:

\`\`\`json
{
"name": "Paradise Springs Championship",
"location": "Palm Desert, California",
"description": "A world-class championship course...",
"image": { "asset": { "\_ref": "image-..." } },
"holes": 18,
"par": 72,
"length": 7245,
"difficulty": "Challenging",
"rating": 4.9,
"amenities": ["Driving Range", "Pro Shop", "Restaurant"],
"membershipTiers": [
{
"name": "Individual",
"annualFee": 12500,
"monthlyFee": 350,
"features": ["Unlimited golf access", "Complimentary cart"],
"recommended": false
}
]
}
\`\`\`

## Troubleshooting

- **No courses showing**: Check that your environment variables are set correctly
- **CORS errors**: Make sure your domain is added to CORS origins in Sanity settings
- **Image not loading**: Ensure the image is uploaded and published in Sanity
- **API errors**: Verify your project ID and dataset name are correct

## Deploy Sanity Studio

When ready to deploy:

\`\`\`bash
sanity deploy
\`\`\`

This will deploy your Sanity Studio to `https://your-project.sanity.studio`
\`\`\`

```json file="" isHidden

```
