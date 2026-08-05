Star Wars Character App
A modern web application built with Next.js, TypeScript, and Tailwind CSS to explore Star Wars characters from the SWAPI API with beautiful animations and random character images.

https://via.placeholder.com/800x400?text=Star+Wars+Character+App

✨ Features
Core Features
Character Listing: Browse all Star Wars characters with pagination

Random Images: Each character card displays a unique random image from Picsum Photos

Species-Based Colors: Cards are colored based on the character's species

Character Details Modal: Click on any card to view detailed character information

Search: Search characters by name (partial or complete matching)

Advanced Filters: Filter characters by homeworld, film, or species

Pagination: Navigate through character pages with a clean pagination UI

Image Refresh: Refresh all character images with a single click

Responsive Design: Fully responsive layout for all screen sizes

UI/UX Features
Glass-morphism Effects: Modern translucent UI elements with backdrop blur

Smooth Animations: Framer Motion powered animations for cards, modals, and transitions

Dark Space Theme: Immersive dark gradient background with Star Wars theme

Hover Effects: Interactive card animations including scale, rotation, and glow effects

Loading States: Animated loading spinners and skeleton placeholders

Error Handling: User-friendly error states with retry functionality

Empty States: Beautiful empty state UI when no characters match the search

🚀 Tech Stack
Framework: Next.js 14 (App Router)

Language: TypeScript

Styling: Tailwind CSS

Animations: Framer Motion

API Client: Axios

Icons: Lucide React

Image Service: Picsum Photos

📦 Installation
Prerequisites
Node.js 18+ or later

npm or yarn package manager

Step-by-Step Setup
Clone the repository

bash
git clone <repository-url>
cd star-wars-app
Install dependencies

bash
npm install
# or
yarn install
Run the development server

bash
npm run dev
# or
yarn dev
Open your browser
Navigate to http://localhost:3000

Production Build
bash
npm run build
npm start
# or
yarn build
yarn start
📁 Project Structure
text
star-wars-app/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Main page with all logic
│   │   ├── layout.tsx               # Root layout
│   │   └── globals.css              # Global styles
│   ├── components/
│   │   ├── CharacterCard.tsx        # Character card component
│   │   ├── CharacterModal.tsx       # Character details modal
│   │   ├── SearchFilters.tsx        # Search and filters component
│   │   ├── Pagination.tsx           # Pagination component
│   │   └── RefreshButton.tsx        # Image refresh button
│   ├── types/
│   │   └── index.ts                 # TypeScript type definitions
│   └── utils/
│       └── helper.ts                # Utility functions
├── public/                          # Static assets
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── tailwind.config.js               # Tailwind CSS config
├── next.config.js                   # Next.js config
└── README.md                        # Documentation
🎯 Features in Detail
Character Cards
Random image from Picsum Photos for each character

Color-coded based on species (Human: Red, Droid: Teal, Wookiee: Blue, etc.)

Hover animations with scale and rotation

Click to view detailed information

Character Modal
Character name as header

Height in meters

Mass in kilograms

Birth year

Number of films

Date added (dd-MM-yyyy format)

Homeworld details (name, terrain, climate, residents count)

Search & Filters
Search: Type any character name (partial matching supported)

Filters:

Homeworld: Filter by planet name

Film: Filter by film ID

Species: Filter by species name

Combine search with filters for precise results

Image Refresh
Click "Refresh Images" button to load new random images for all characters

Images automatically update every minute

🎨 Color Palette
Character cards are color-coded by species:

Species	Color	Hex Code
Human	Red	#FF6B6B
Droid	Teal	#4ECDC4
Wookiee	Sky Blue	#45B7D1
Rodian	Green	#96CEB4
Hutt	Yellow	#FFEAA7
Yoda's Species	Purple	#A29BFE
Twi'lek	Pink	#FD79A8
Ewok	Orange	#FDCB6E
Unknown	Gray	#B2BEC3
📱 Responsive Design
The application is fully responsive across all devices:

Mobile: Single column layout (sm)

Tablet: Two columns (md)

Desktop: Three columns (lg)

Large Desktop: Four columns (xl)

🔧 API Integration
The app integrates with the SWAPI (Star Wars API):

GET /api/people/?page={page} - Fetch characters with pagination

GET /api/planets/{id} - Fetch planet details

GET /api/films/{id} - Fetch film details

GET /api/species/{id} - Fetch species details

Random Images
Images are served from Picsum Photos with the following URL pattern:

text
https://picsum.photos/seed/{seed}/300/400
The seed is dynamically generated based on character index and timestamp to ensure unique images.

🚦 Error Handling
The app handles various error scenarios gracefully:

API Errors: Displays user-friendly error messages with retry button

Network Issues: Shows connectivity errors with option to retry

Image Load Failures: Fallback images when Picsum fails to load

Empty States: Informative messages when no characters match filters

📝 Environment Variables
Create a .env.local file in the root directory:

env
NEXT_PUBLIC_API_URL=https://swapi.info/api

![Screenshot 1](./public/1.png)

![Screenshot 2](./public/2.png)

![Screenshot 3](./public/3.png)

![Screenshot 4](./public/4.png)

![Screenshot 5](./public/5.png)