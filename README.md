# Aanya Jain - Modern Dynamic Portfolio

This is a premium, highly animated, and fully responsive portfolio website built for **Aanya Jain**, a Full-Stack Developer, AI/ML Enthusiast, and Mobile App Developer.

## 🚀 Tech Stack

- **Frontend:** React.js, Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Routing:** React Router DOM
- **Contact Form:** Formspree email notifications and submission storage

## 📁 Project Structure

```text
portfolio/
├── public/
│   ├── resume.pdf          # Add your resume here
│   └── profile-image.png   # Add your profile image here
├── src/
│   ├── components/         # Reusable UI components
│   ├── data/               # Dynamic data files (projects, skills, etc.)
│   ├── pages/              # Page components (Home, ProjectDetails)
│   ├── routes/             # Route configurations
│   ├── App.jsx             # Main App component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles & Tailwind directives
```

## 🛠️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Contact Form

The contact form posts to Formspree. Formspree sends email notifications and stores submissions in its dashboard.

Create a `.env` file from `.env.example`:

```bash
cp .env.example .env
```

Add your Formspree endpoint:

```text
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

In Formspree, set the recipient email to `aanya040904@gmail.com`.

## 🌟 Key Features

- **Dynamic Content:** All sections (Projects, Skills, Experience, etc.) are rendered from local data files in `src/data/`.
- **Premium Design:** Modern dark theme with glassmorphism, gradients, and glowing effects.
- **Rich Animations:** Smooth scroll reveals, staggered list animations, hover effects, and page transitions using Framer Motion.
- **Project Detail Pages:** Every project has its own dedicated page with detailed information.
- **Fully Responsive:** Optimized for all screen sizes from mobile to desktop.
- **Interactive UI:** Filterable project gallery, animated typing text, and interactive cards.

## 📝 Customization

To update the content, simply modify the JavaScript files in the `src/data/` directory:
- `projects.js`: Add or edit your projects.
- `skills.js`: Update your technical and soft skills.
- `experience.js`: Manage your work history.
- `education.js`: Update your academic qualifications.
- `certifications.js`: List your certificates.

## 📄 License

This project is open-source and available under the MIT License.
