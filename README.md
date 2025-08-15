# UPKRAFT - Tutoring Platform Dashboard

A modern, responsive dashboard for the UPKRAFT tutoring platform built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, and GSAP animations.

## 🚀 Features

- **Modern UI/UX**: Clean, professional design with smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Components**: Hover effects, smooth transitions, and engaging animations
- **Real-time Data Display**: Performance metrics, upcoming lessons, and student information
- **GSAP Animations**: Smooth entrance animations and interactive elements
- **Accessible**: Built with accessibility in mind using shadcn/ui components

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animations**: GSAP (GreenSock Animation Platform)
- **Icons**: Lucide React
- **Development**: ESLint, PostCSS

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd upfrafttt
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Dashboard Sections

### Sidebar Navigation

- UPKRAFT branding
- Navigation menu with icons
- Active state indicators
- Logout functionality

### Header

- Search functionality
- Notification and message icons
- User profile display

### Main Content

- **Profile Card**: Tutor information with stats
- **Performance Metrics**: Key performance indicators
- **Upcoming Lessons**: Lesson schedule with student details
- **Refer & Earn**: Referral program promotion
- **Performance Gauges**: Visual performance indicators
- **Feedback Pending**: Pending feedback counter

## 🎭 Animations

The dashboard features smooth GSAP animations:

- Sidebar slide-in animation
- Header fade-in effect
- Card stagger animations
- Progress bar animations
- Gauge circle animations
- Hover effects on interactive elements

## 📱 Responsive Design

The dashboard is fully responsive and adapts to different screen sizes:

- **Desktop**: Full layout with sidebar and main content
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Mobile-friendly navigation and layout

## 🎯 Key Features

- **Real-time Updates**: Ready for real-time data integration
- **Interactive Elements**: Hover states and click interactions
- **Performance Optimized**: Fast loading and smooth animations
- **Modern Design**: Clean, professional appearance
- **Accessibility**: WCAG compliant components

## 🔧 Customization

### Colors

The dashboard uses a purple and yellow color scheme that can be easily customized in the Tailwind configuration.

### Components

All components are built with shadcn/ui and can be customized by modifying the component files in `src/components/ui/`.

### Animations

GSAP animations can be modified in the `Dashboard.tsx` component's `useEffect` hook.

## 📄 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and animations
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page component
├── components/
│   ├── ui/                  # shadcn/ui components
│   └── Dashboard.tsx        # Main dashboard component
└── lib/
    └── utils.ts             # Utility functions
```

## 🚀 Deployment

The project can be deployed to any platform that supports Next.js:

- **Vercel**: Recommended for Next.js applications
- **Netlify**: Static site deployment
- **AWS Amplify**: Full-stack deployment
- **Docker**: Containerized deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Tailwind CSS](https://tailwindcss.com/) for utility-first CSS
- [GSAP](https://greensock.com/gsap/) for powerful animations
- [Lucide React](https://lucide.dev/) for beautiful icons
