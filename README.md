# Travel Website - React Application

A complete Travel Website converted from HTML/CSS to a modern React application with component-based architecture.

## 🌐 Live Demo

[Deploy to Netlify or Surge - See DEPLOYMENT.md for instructions]

## 🚀 Features

- **3 Complete Pages:**
  - **Home**: Navigation bar, Header with hero section, Showcase cards, Features section, Footer
  - **About**: Navigation bar, About section, Statistics counts, CTA banner
  - **Contact**: Navigation bar, Contact form, Company address, Footer

- **Component Architecture:**
  - Modular, reusable components
  - Separate components for each section
  - Clean code structure with 12 components total

- **Responsive Design:**
  - Mobile-first approach
  - Media queries for different screen sizes
  - Fully responsive layout

## 📁 Project Structure

```
travel-website-react/
├── public/
│   └── img/                    # All images
├── src/
│   ├── components/
│   │   ├── shared/             # Reusable components (Navbar, Footer)
│   │   ├── home/               # Home page components
│   │   ├── about/              # About page components
│   │   └── contact/            # Contact page components
│   ├── pages/                  # Page components
│   └── styles/                 # CSS files
├── package.json
└── README.md
```

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd travel-website-react
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized build in the `build` folder.

## 🚢 Deployment

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `build` folder to [netlify.com](https://netlify.com)

Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

### Deploy to Surge

1. Build the project: `npm run build`
2. Install Surge: `npm install -g surge`
3. Deploy: `cd build && surge`

See `DEPLOYMENT.md` for detailed instructions.

## 🛠️ Technologies Used

- React 19.2.0
- React Router DOM 7.9.6
- Font Awesome (via CDN)
- CSS3 with Flexbox
- Responsive Design

## 📝 Components

### Shared Components
- **Navbar**: Navigation bar with links to all pages
- **Footer**: Footer with social media links

### Home Page Components
- **Header**: Hero section with main heading and CTA button
- **Showcase**: Two showcase cards with images and descriptions
- **Features**: Three feature boxes highlighting services

### About Page Components
- **AboutSection**: Two-column list of features
- **Counts**: Statistics display (Travelled, Places, Guide, Sport)
- **CTABanner**: Call-to-action banner with contact link

### Contact Page Components
- **ContactForm**: Contact form with validation
- **CompanyAddress**: Company location, email, and phone information

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is created for educational purposes.

## 👤 Author

[Your Name]

## 📧 Contact

For questions or issues, please open an issue in the repository.

