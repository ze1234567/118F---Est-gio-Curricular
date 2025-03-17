# 118Fund

A modern donation campaign platform built with Next.js, TypeScript, and Tailwind CSS, using the ShadCN component library.

## 🚀 Features

- **Campaign-Based Structure**: Each donation campaign has its own dedicated URL (`/[campaign]`)
- **Modern UI**: Built with ShadCN components and Tailwind CSS for a consistent design system
- **Performance Optimized**: Leverages Next.js 15 features including TurboPack
- **Fully Typed**: Built entirely with TypeScript for type safety
- **Responsive Design**: Optimized for all device sizes

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Components**: [ShadCN](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Development Tools**:
  - ESLint 9 for code quality
  - TurboPack for faster development builds

## 🏗️ Project Structure

```
src/
├── app/               # Next.js app directory
│   ├── [campaign]/    # Dynamic campaign routes
│   ├── globals.css    # Global styles
│   ├── layout.tsx     # Root layout component
│   └── page.tsx       # Home page component
├── components/        # Reusable components
│   └── ui/            # UI components based on ShadCN
└── lib/               # Utility functions and shared code
```

## 🚦 Getting Started

### Installation

1. Clone the repository:

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📝 Development Guidelines

1. **Styling Approach**:

   - Always use Tailwind CSS for styling
   - Never use inline CSS styles
   - Use the `cn()` utility for merging class names

2. **Component Development**:

   - All components should be placed inside the `components/` directory
   - UI components should extend from the ShadCN library when possible
   - Create component variants using ShadCN's variant pattern with `class-variance-authority`

3. **Asset Optimization**:

   - Use Next.js Image component for all images

4. **TypeScript**:
   - Use proper typing for all components and functions
   - Avoid using `any` type

## 🔄 Available Commands

- `npm run dev` - Start the development server with TurboPack
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint to check code quality
