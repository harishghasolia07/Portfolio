# Personal Portfolio

A modern, responsive portfolio website built with Next.js 13+ and TypeScript, showcasing my projects, skills, and professional experience as a Full Stack Developer.

## 🚀 Features

- **Modern Design**: Clean, professional layout with dark/light theme support
- **Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Interactive Components**: Dynamic project showcase with expand/collapse functionality
- **Hover Effects**: Smooth animations and image scaling on hover
- **Social Integration**: Direct links to GitHub, LinkedIn, X (Twitter), and email
- **Performance Optimized**: Built with Next.js for optimal loading speeds
- **Type Safe**: Full TypeScript implementation for better development experience

## 🛠️ Tech Stack

- **Framework**: Next.js 13+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui, Radix UI
- **Icons**: Lucide React
- **Theme**: next-themes for dark/light mode
- **Deployment**: Vercel (recommended)

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/harishghasolia07/personal-portfolio.git
cd personal-portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 🏗️ Project Structure

```
├── app/                    # Next.js 13+ app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx          # Home page
│   └── providers.tsx     # Theme and other providers
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── magicui/          # Custom UI components
│   ├── ContactMe.tsx     # Contact section
│   ├── CustomDock.tsx    # Navigation dock
│   ├── Education.tsx     # Education timeline
│   ├── Intro.tsx         # Introduction section
│   ├── Projects.tsx      # Projects showcase
│   ├── Skills.tsx        # Skills display
│   ├── Videos.tsx        # Video portfolio
│   └── WorkExperience.tsx # Work experience timeline
├── lib/                  # Utility functions
├── public/               # Static assets
│   ├── images/          # Project images and profile picture
│   └── videos/          # Project demo videos
└── components.json       # Shadcn/ui configuration
```

## 🎨 Customization

### Adding New Projects

Edit `components/Projects.tsx` and add your project to the `projectsData` array:

```typescript
{
  title: "Your Project Name",
  description: "Project description...",
  link: "https://your-project-url.com",
  code: "https://github.com/username/repository",
  previewImage: "/images/your-project-preview.png",
  technologies: ["React", "Next.js", "TypeScript", "..."]
}
```

### Updating Personal Information

- **Introduction**: Edit `components/Intro.tsx`
- **Skills**: Update the skills array in `components/Skills.tsx`
- **Work Experience**: Modify `components/WorkExperience.tsx`
- **Education**: Update `components/Education.tsx`
- **Social Links**: Edit the DATA object in `components/CustomDock.tsx`

### Adding Images

Place your images in the `public/images/` directory and reference them with `/images/filename.ext` in your components.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

This is a standard Next.js application and can be deployed to any platform that supports Node.js:

- Netlify
- Railway
- Heroku
- DigitalOcean App Platform

## 📝 Environment Variables

No environment variables are required for basic functionality. If you add features like contact forms or analytics, create a `.env.local` file:

```env
# Example for future features
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id
EMAILJS_SERVICE_ID=your_emailjs_service_id
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Harish Ghasolia**
- GitHub: [@harishghasolia07](https://github.com/harishghasolia07)
- LinkedIn: [harish-ghasolia-19a92a206](https://www.linkedin.com/in/harish-ghasolia-19a92a206/)
- X (Twitter): [@harishghasolia7](https://x.com/harishghasolia7)
- Email: harishghasolia07@gmail.com

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Lucide](https://lucide.dev/) for the icon library
- [Vercel](https://vercel.com/) for deployment platform

---

⭐ Star this repository if you found it helpful!
