# Portfolio Design Guidelines for Abhinav Tiwari

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern portfolio sites like the provided reference (Aditya Gupta's portfolio), Linear's clean typography, and Stripe's refined aesthetic. Focus on a single-page, scroll-driven experience with smooth transitions.

## Core Design Principles
- Professional yet approachable engineering portfolio
- Emphasis on technical credibility and project depth
- Clear hierarchy between sections with visual breathing room
- Modern gradient treatments and subtle animations

## Typography System
**Font Families** (Google Fonts):
- Primary: 'Inter' (headings, UI elements) - weights 400, 600, 700, 800
- Secondary: 'Poppins' (body text, descriptions) - weights 400, 500, 600

**Hierarchy**:
- Hero title: text-5xl/text-6xl/text-7xl, font-bold
- Section headings: text-3xl/text-4xl, font-bold
- Subsection titles: text-xl/text-2xl, font-semibold
- Body text: text-base/text-lg, font-normal
- Captions/labels: text-sm, font-medium

## Layout System
**Spacing Units**: Consistent use of Tailwind spacing: 4, 6, 8, 12, 16, 20, 24 (e.g., p-8, gap-6, my-20)

**Container Strategy**:
- Full-width sections with inner max-w-6xl/max-w-7xl centering
- Section padding: py-20 desktop, py-12 mobile
- Component spacing: gap-8 to gap-12 for card grids

## Page Structure (Single-Page Design)

### 1. Navigation Bar
Fixed top navigation with blur background (backdrop-blur-lg)
- Logo/Name on left
- Navigation links: About, Experience, Education, Skills, Projects, Contact
- Download Resume button (outlined style)
- Smooth scroll behavior to sections

### 2. Hero Section (100vh)
**Background**: Gradient overlay with subtle pattern or mesh gradient effect
**Content Layout**: Centered vertical alignment
- "Hi, I'm" introductory text (text-xl)
- "ABHINAV TIWARI" (text-6xl/text-7xl, font-bold, letter-spacing tight)
- Subtitle: "Electronics & Communication Engineer | AI/ML Enthusiast" (text-xl/text-2xl)
- Brief tagline: "Building intelligent systems through code and innovation" (text-lg, muted)
- CTA buttons: "View My Work" (primary gradient button) + "Download Resume" (outlined button with blur background)
- Social icons row: GitHub, LinkedIn (with hover scale effect)

**No large hero image needed** - use gradient background with geometric patterns instead

### 3. About Me Section
Two-column layout (desktop), single column (mobile)
- Left: Professional headshot placeholder with gradient border (w-64 to w-80, rounded-2xl)
- Right: 
  - "About Me" heading
  - 2-3 paragraphs highlighting ECE background, AI/ML passion, automation projects
  - Stats grid (2x2): "8.1 GPA" | "2 Internships" | "5+ Projects" | "3 Certifications"

### 4. Professional Experience Section
Timeline-style layout with gradient connecting line
- Each experience card:
  - Company logo placeholder (circular, left aligned)
  - Role, company, duration in header
  - 3-4 bullet points with icon prefixes
  - Gradient left border on cards
  - Hover effect: subtle lift and shadow

### 5. Education Section
Card-based layout
- Main degree card (larger, featured):
  - University logo placeholder
  - B.Tech ECE, University of Lucknow
  - GPA: 8.1 (highlighted with gradient background)
  - Coursework pills: C Programming, DSA, AI/ML
- Secondary card: IIT Madras SWAYAM course

### 6. Skills Section
Grid layout with category cards (2x2 desktop, stacked mobile)
- Programming Languages card: Icons/logos for Python, C/C++, JS, HTML, CSS
- Tools & Technologies card: VS Code, Git, Jupyter, Linux, Excel icons
- Machine Learning card: Data preprocessing, model building, visualization keywords
- Soft Skills card: Problem solving, communication, teamwork, time management

**Visual Treatment**: Each card has gradient border, icon/logo at top, skill pills below

### 7. Projects Section (Featured)
Filter tabs: "All Projects" | "AI/ML" | "Web Apps"

2-column grid (desktop), single column (mobile)
- **FaceCard** project card:
  - Project thumbnail placeholder (mockup of attendance interface)
  - Title + brief description
  - Tech stack pills: Python, Flask, dlib, face-recognition
  - "View Details" link with arrow icon
  
- **AtomicAI** project card:
  - Project thumbnail placeholder (voice assistant visual)
  - Title + brief description
  - Tech stack pills: Python, Voice Recognition, Desktop Automation
  - "View Details" link

**Card Design**: Gradient borders, hover lift effect, rounded-xl corners

### 8. Certifications & Achievements Section
3-column grid of achievement cards (stacked mobile)
- Oracle Cloud AI certification badge
- JPMorgan software simulation badge
- Code Jam 6th rank trophy icon

Each card: Icon at top, title, date/detail below

### 9. Contact Section
Centered layout with gradient background treatment
- "Get In Touch" heading
- Subheading: "Open to opportunities in AI/ML and software engineering"
- Contact grid (2x2):
  - Email: abhinavt464@gmail.com (with mail icon)
  - Phone: +91 9140326618 (with phone icon)
  - LinkedIn link (with LinkedIn icon)
  - GitHub link (with GitHub icon)
- Each contact item is clickable with hover effect

### 10. Footer
Centered, minimal
- Copyright text
- Quick links to sections
- Social icons

## Component Library

**Buttons**:
- Primary: Gradient background (bg-gradient-to-r), rounded-lg, px-8 py-3, font-semibold
- Secondary: Outlined with gradient border, backdrop-blur background, hover fill effect

**Cards**:
- White/semi-transparent background
- Gradient border (via border-image or pseudo-element)
- Shadow on hover: shadow-lg to shadow-2xl transition
- Rounded corners: rounded-xl to rounded-2xl
- Padding: p-6 to p-8

**Pills/Tags**:
- Small rounded-full badges
- Semi-transparent background
- text-sm, px-3 py-1

**Icons**: Use Heroicons (outline style) via CDN for consistency

## Animations
**Very Minimal** - only where it enhances UX:
- Fade-in on scroll for section entries (intersection observer)
- Hover lift effect on cards (translate-y-1 to translate-y-2)
- Smooth scroll between sections
- Button hover scale (scale-105)

NO complex animations, parallax effects, or scroll-triggered sequences

## Images
**Where to Use Images**:
1. About section: Professional headshot placeholder (square or circular crop, 300-400px)
2. Project cards: Interface mockups/screenshots (16:9 aspect ratio, ~400px wide)
3. Company/university logos: Small circular icons (64-80px)

**No large hero image** - gradient background sufficient for modern tech portfolio aesthetic

## Responsive Breakpoints
- Mobile: Base styles, single column layouts
- Tablet (md): 2-column grids where appropriate
- Desktop (lg/xl): Full multi-column layouts, max-widths applied