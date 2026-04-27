# 🚀 Creative Developer Portfolio

A stunning, mind-blowing personal portfolio website built with React, Vite, Three.js, and Framer Motion. Features 3D particle effects, smooth scroll animations, and a modern dark theme design.

## ✨ Features

- **3D Particle Background**: Interactive Three.js particle system with mouse tracking
- **Smooth Animations**: Framer Motion powered scroll animations and transitions
- **Modern Design**: Dark theme with gradient accents and glassmorphism effects
- **Fully Responsive**: Optimized for all devices and screen sizes
- **Interactive Components**: Hover effects, animated buttons, and dynamic content
- **Smooth Navigation**: Sticky navigation with active section highlighting
- **Contact Form**: Functional contact form with validation
- **Project Showcase**: Filterable project gallery with detailed cards
- **Experience Timeline**: Visual timeline for work experience and education

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Three.js** - 3D graphics and particle effects
- **Framer Motion** - Animation library
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🚀 Deployment

### GitHub Pages

1. **Update the base path in `vite.config.js`**
   ```javascript
   export default defineConfig({
     base: '/your-repo-name/', // Replace with your repository name
     // ... other config
   })
   ```

2. **Build and deploy**
   ```bash
   npm run deploy
   ```

This will:
- Build the project
- Deploy to the `gh-pages` branch
- Make your site available at `https://yourusername.github.io/your-repo-name/`

### Other Platforms

For Vercel, Netlify, or other platforms:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your preferred platform

## 📝 Customization

### Personal Information

Update the following files with your information:

1. **Hero Section** (`src/components/Hero.jsx`)
   - Change "Your Name" to your actual name
   - Update the typing text to match your role

2. **About Section** (`src/components/About.jsx`)
   - Update the bio and description
   - Modify skills and expertise levels
   - Add your photo

3. **Experience Section** (`src/components/Experience.jsx`)
   - Add your work experience
   - Update education details
   - Add certifications

4. **Projects Section** (`src/components/Projects.jsx`)
   - Add your projects
   - Update project details and technologies
   - Add project images/screenshots

5. **Contact Section** (`src/components/Contact.jsx`)
   - Update contact information
   - Add social media links
   - Configure form submission

### Styling

- **Colors**: Modify `tailwind.config.js` to change the color scheme
- **Animations**: Adjust animation parameters in component files
- **Layout**: Modify component structures for different layouts

### 3D Effects

- **Particle System**: Edit `src/components/ParticleBackground.jsx` to customize:
  - Particle count
  - Colors and gradients
  - Animation speed
  - Mouse interaction sensitivity

## 📁 Project Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navigation.jsx
│   │   ├── ParticleBackground.jsx
│   │   └── Projects.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run deploy` - Deploy to GitHub Pages
- `npm run lint` - Run ESLint

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or feedback, please reach out through the contact form on the website or via email at hello@example.com.

---

Built with ❤️ using React, Vite, and Three.js