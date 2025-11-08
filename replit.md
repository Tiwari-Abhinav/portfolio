# Abhinav Tiwari - Portfolio Website

A modern, professional portfolio website showcasing experience in Electronics & Communication Engineering with specialization in AI/ML.

## Overview

This is a single-page portfolio application built with React, TypeScript, and Tailwind CSS. It features:

- **Hero Section**: Animated introduction with name, title, and call-to-action buttons
- **About Me**: Professional summary with statistics
- **Professional Experience**: Timeline-style display of internships at Power Grid Corporation and Learners Galaxy
- **Education**: B.Tech from University of Lucknow and IIT Madras AI/ML certification
- **Skills**: Categorized display of programming languages, tools, ML capabilities, and soft skills
- **Projects**: Featured projects including FaceCard and AtomicAI
- **Certifications**: Oracle Cloud AI certification, JPMorgan simulation, and Code Jam achievement
- **Contact**: Contact information with email, phone, LinkedIn, and GitHub links
- **Dark Mode**: Theme toggle for light/dark mode with persistence
- **Smooth Animations**: Scroll-triggered fade-in animations for sections
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## Technology Stack

### Frontend
- React 18
- TypeScript
- Tailwind CSS
- Wouter (routing)
- Shadcn UI components
- Lucide React (icons)

### Backend
- Express.js (minimal, for serving)
- Vite (dev server and build tool)

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── Hero.tsx              # Landing section
│   │   ├── About.tsx             # About me section
│   │   ├── Experience.tsx        # Professional experience
│   │   ├── Education.tsx         # Educational background
│   │   ├── Skills.tsx            # Skills categorization
│   │   ├── Projects.tsx          # Featured projects
│   │   ├── Certifications.tsx    # Achievements
│   │   ├── Contact.tsx           # Contact information
│   │   ├── Navigation.tsx        # Fixed navigation bar
│   │   └── ThemeToggle.tsx       # Dark mode toggle
│   ├── pages/
│   │   └── Home.tsx              # Main page
│   ├── hooks/
│   │   └── useScrollAnimation.ts # Scroll animations
│   └── index.css                 # Global styles
public/
└── ABHINAV-TIWARI-Resume.pdf     # Resume file
```

## Customization Guide

### 1. Update Social Media Links

Replace the placeholder URLs with your actual profiles:

**In `client/src/components/Hero.tsx`:**
```tsx
// Line ~57
href="https://github.com/yourusername"  // Replace with your GitHub

// Line ~67
href="https://linkedin.com/in/yourprofile"  // Replace with your LinkedIn
```

**In `client/src/components/Contact.tsx`:**
```tsx
// Lines 21-30
{
  icon: Linkedin,
  label: "LinkedIn",
  value: "Connect on LinkedIn",
  href: "https://linkedin.com/in/yourprofile"  // Replace
},
{
  icon: Github,
  label: "GitHub",
  value: "View GitHub Profile",
  href: "https://github.com/yourusername"  // Replace
}
```

### 2. Update Resume PDF

Replace the placeholder PDF with your actual resume:

1. Prepare your resume as a PDF file
2. Name it `ABHINAV-TIWARI-Resume.pdf`
3. Place it in the `public/` directory (replace the existing file)

The download buttons throughout the site will automatically serve your new resume.

### 3. Update Content

To modify your portfolio information:

- **Professional Experience**: Edit `client/src/components/Experience.tsx`
- **Education**: Edit `client/src/components/Education.tsx`
- **Skills**: Edit `client/src/components/Skills.tsx`
- **Projects**: Edit `client/src/components/Projects.tsx`
- **Certifications**: Edit `client/src/components/Certifications.tsx`
- **Contact Info**: Edit `client/src/components/Contact.tsx`

### 4. Customize Colors

The portfolio uses a purple gradient theme. To change colors, edit `client/src/index.css`:

```css
/* Light mode - line 32-39 */
--primary: 250 95% 62%;  /* Main brand color */

/* Dark mode - line 116-123 */
--primary: 250 95% 65%;  /* Main brand color (dark) */
```

## Running the Project

The workflow "Start application" runs automatically and serves the portfolio at:
- Frontend: http://localhost:5000
- The application uses Vite for hot module replacement

## Features

### Dark Mode
- Click the sun/moon icon in the navigation to toggle themes
- Preference is saved to localStorage
- Respects system preference on first visit

### Smooth Scrolling
- Click any navigation link to smoothly scroll to that section
- Animated scroll-down button on hero section
- Sections fade in as you scroll

### Responsive Design
- Mobile-friendly navigation menu
- Adaptive layouts for all screen sizes
- Touch-friendly interactive elements

## SEO Optimization

The portfolio includes:
- Descriptive meta tags
- Semantic HTML structure
- Unique page title
- Meta description for search engines

## Browser Support

Modern browsers supporting:
- ES6+ JavaScript
- CSS Grid & Flexbox
- Intersection Observer API
- Local Storage

## Notes

- All content is currently hardcoded (no database needed for a portfolio)
- Social links are placeholders - update with your actual URLs
- Resume PDF is a placeholder - replace with your actual resume
- The portfolio is designed to be a static site that can be easily deployed
