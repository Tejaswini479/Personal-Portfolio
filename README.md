# 🎓 CSE Student Portfolio Website

A modern, professional, and fully responsive personal portfolio website built for Computer Science & Engineering students. Perfect for showcasing your projects, skills, and experience to potential employers and recruiters.

## ✨ Features

- **Modern UI Design**: Clean and professional layout with smooth animations
- **Dark/Light Mode**: Toggle between dark and light themes with preference persistence
- **Fully Responsive**: Works seamlessly on mobile, tablet, and desktop devices
- **Sticky Navigation**: Easy access to all sections with smooth scroll behavior
- **Interactive Sections**:
  - Hero section with call-to-action buttons
  - About Me with education details and career goals
  - Skills showcase with animated progress bars
  - Featured projects with GitHub and live demo links
  - Resume download section
  - Contact form with social media links
  - Footer with social connections

## 🛠️ Built With

- **React** - Frontend library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling and responsive design
- **Motion (Framer Motion)** - Smooth animations
- **Lucide React** - Beautiful icons
- **Vite** - Fast build tool

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- npm or pnpm

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 3. Run Development Server

```bash
npm run dev
# or
pnpm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## 🎨 Customization Guide

### Personal Information

#### Update Your Name and Details

1. **Hero Section** (`/src/app/components/Hero.tsx`):
   - Change "Your Name" to your actual name
   - Update the tagline and description
   - Update social media links (GitHub, LinkedIn, Email)

2. **About Section** (`/src/app/components/About.tsx`):
   - Modify the bio paragraphs
   - Update education details (University name, CGPA, graduation year)
   - Customize career goals and interests

3. **Contact Section** (`/src/app/components/Contact.tsx`):
   - Update email address
   - Update phone number
   - Update location

4. **Footer** (`/src/app/components/Footer.tsx`):
   - Change "Your Name" to your name
   - Update social media links

### Skills

Edit `/src/app/components/Skills.tsx` to update your skills:

```typescript
const skillCategories = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Python', level: 85 }, // Adjust levels 0-100
      // Add or remove skills as needed
    ],
  },
  // Add more categories
];
```

### Projects

Edit `/src/app/components/Projects.tsx` to showcase your projects:

```typescript
const projects = [
  {
    title: 'Your Project Title',
    description: 'Your project description',
    technologies: ['Tech1', 'Tech2'],
    github: 'https://github.com/yourusername/project',
    demo: 'https://your-demo-link.com', // or null if no demo
    color: 'from-blue-900 to-blue-800', // Tailwind gradient
  },
  // Add more projects
];
```

### Resume

1. Add your resume PDF file to the `/public` folder (create it if it doesn't exist)
2. Update the download link in `/src/app/components/Resume.tsx`:

```typescript
const handleDownload = () => {
  // Create a link element and trigger download
  const link = document.createElement('a');
  link.href = '/your-resume.pdf'; // Update with your PDF filename
  link.download = 'YourName_Resume.pdf';
  link.click();
};
```

3. Update resume highlights with your information

### Theme Colors

To change the color scheme, edit the Tailwind classes in components:
- Primary color: `blue-600` (used throughout)
- Change to your preferred color: `purple-600`, `green-600`, etc.

### Images

- The hero section uses an Unsplash image. Replace it with your own photo if desired
- Update the image URL in `/src/app/components/Hero.tsx`

## 📦 Build for Production

```bash
npm run build
# or
pnpm run build
```

The build files will be in the `dist` folder.

## 🌐 Deployment

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/portfolio",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Deploy:
```bash
npm run deploy
```

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://www.netlify.com/)
3. Click "New site from Git"
4. Connect your GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com/)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite settings
6. Click "Deploy"

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 SEO Best Practices

1. Update the `<title>` and meta tags in `/index.html`
2. Add a favicon
3. Include meta description for search engines
4. Add Open Graph tags for social media sharing

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

Your Name - your.email@example.com

Portfolio Link: [https://yourportfolio.com](https://yourportfolio.com)

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Images from [Unsplash](https://unsplash.com/)
- UI components inspired by modern web design trends

---

**Note**: Remember to replace all placeholder information (Your Name, email, GitHub username, etc.) with your actual details before deploying!

## 🎓 Perfect For

- CSE/IT students seeking internships
- Fresh graduates looking for entry-level positions
- Developers building their online presence
- Anyone wanting a professional portfolio website

Good luck with your job search! 🚀
