# Create WebbX App

A modern, production-ready Next.js 16 template with TypeScript, Tailwind CSS, and an interactive setup experience.

## ✨ Features

- ⚡ **Next.js 16** with App Router and Turbopack
- 🔷 **TypeScript** for type safety
- 🎨 **Tailwind CSS v4** - CSS-first configuration
- 🧩 **HeroUI v3** - Modern UI components built on React Aria
- 📦 **Smart Package Manager** - Auto-detects Bun/Yarn/npm
- 🔐 **Authentication Ready** - Pre-built auth forms and layouts
- 📱 **Responsive Design** - Mobile-first approach
- 🌙 **Dark Mode** - Built-in theme switching
- 🔄 **Optional Integrations** - Choose what you need:
  - Zustand (State Management)
  - TanStack Query (Data Fetching) 
  - Framer Motion (Animations)
  - React Dropzone (File Handling)
- 🛠 **Development Tools** - ESLint, Prettier, TypeScript
- 🐳 **Docker Ready** - Production-ready Dockerfile
- 🚀 **Interactive Setup** - Choose only what you need

## 🚀 Quick Start

### Using npx (Recommended)

```bash
# For stable release (coming soon)
npx create-webbx-app@latest my-app

# For current development version
npx create-webbx-app@alpha my-app

cd my-app
npm run dev
```

### Manual Installation

```bash
git clone https://github.com/thompsonmanda08/next-app-template.git my-app
cd my-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view your application.

## 🎛 Interactive Setup

The template includes an interactive setup process that lets you choose:

### Package Manager
- **Bun** (fastest)
- **Yarn** (stable) 
- **npm** (default)

### Optional Packages
- **Zustand** - State management
- **TanStack Query** - Data fetching & caching
- **Framer Motion** - Animations
- **React Dropzone** - File handling

HeroUI v3, Tailwind CSS v4 and Lucide React are always included.

## 📁 Project Structure

```
src/
├── app/                    # Next.js 16 App Router
│   ├── (auth)/            # Authentication pages (login, register, etc.)
│   ├── (private)/         # Protected routes (dashboard, etc.)
│   ├── (public)/          # Public pages (support, legal, etc.)
│   ├── _actions/          # Server actions
│   ├── api/               # API routes
│   ├── fonts/             # Font files (Inter variable)
│   └── globals.css        # Global styles & Tailwind imports
├── components/            # React components
│   ├── base/              # Base reusable components
│   ├── elements/          # Composed UI elements
│   ├── forms/             # Form components (login, register, etc.)
│   └── ui/                # Core UI components (buttons, inputs, etc.)
├── hooks/                 # Custom React hooks
├── lib/                   # Utility libraries (utils, constants, etc.)
├── types/                 # TypeScript type definitions
└── proxy.ts               # Next.js proxy (formerly middleware)
```

## 📜 Available Scripts

- `npm run dev` - Start development server (Turbopack)
- `npm run build` - Build for production  
- `npm run build:clean` - Clean build (removes .next)
- `npm run build:production` - Production build with NODE_ENV
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript checks
- `npm run type-check:watch` - Run TypeScript checks in watch mode

## Docker Support

### Development

```bash
docker build -t my-app .
docker run -p 3000:3000 --name my-app my-app
```

### Production

```bash
docker build --build-arg VERSION=1.0.0 -t my-app:1.0.0 .
docker run -p 3000:3000 my-app:1.0.0
```

## 🎨 Customization

### Branding & Content
1. **Logo**: Replace logo in `src/components/base/logo.tsx`
2. **Colors**: Edit the HeroUI CSS variables in `src/app/globals.css`
3. **Typography**: Modify font imports in `src/app/layout.tsx`
4. **Content**: Update placeholder text in components and pages

### Theme Configuration
- **HeroUI Themes**: Edit the `:root` and `.dark` variables in `src/app/globals.css` ([theming docs](https://heroui.com/docs/react/getting-started/theming))
- **Tailwind**: Add tokens in the `@theme inline` block of `src/app/globals.css`
- **Dark mode**: Colors switch with the `.dark` class set by next-themes

### Adding Features
1. **New pages**: Add to appropriate route groups in `src/app/`
2. **Components**: Follow the existing structure in `src/components/`
3. **API routes**: Add endpoints in `src/app/api/`
4. **Hooks**: Create custom hooks in `src/hooks/`

## 🛠 Tech Stack

### Core
- **Framework**: Next.js 16 with App Router, React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Package Manager**: Bun/Yarn/npm (auto-detected)

### Default Integrations
- **UI Components**: HeroUI v3 (included by default)

### Optional Integrations (Choose during setup)
- **Icons**: Lucide React
- **State Management**: Zustand
- **Data Fetching**: TanStack Query
- **Animation**: Framer Motion  
- **File Handling**: React Dropzone
- **Theming**: next-themes for dark/light mode

### Development Tools
- **Linting**: ESLint + Prettier
- **Type Checking**: TypeScript
- **Build**: Next.js optimized builds
- **Containerization**: Docker support

## 📦 Version Information

- **Current Release**: `2.0.0` (Next.js 16, React 19, Tailwind CSS v4, HeroUI v3)
- **Previous**: `1.6.0` (Next.js 15, HeroUI v2)

### Using Different Versions
```bash
# Latest alpha (recommended for testing)
npx create-webbx-app@alpha my-app

# Future beta version  
npx create-webbx-app@beta my-app

# Future stable version
npx create-webbx-app@latest my-app
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Setup
```bash
git clone https://github.com/thompsonmanda08/next-app-template.git
cd next-app-template
npm install
npm run dev
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💫 Support

If you find this template helpful, please consider:
- ⭐ **Star** the repository on GitHub
- 🐛 **Report issues** you encounter
- 💡 **Suggest features** you'd like to see
- 🤝 **Contribute** improvements

---

**Made with ❤️ by [Thompson Manda](https://github.com/thompsonmanda08)**