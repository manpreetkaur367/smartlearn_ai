# Smart Video Learning - Frontend

A modern React-based frontend for the Smart Video Learning Tool that transforms YouTube videos into comprehensive learning packages.

## Features

- 🎥 YouTube video processing
- 📝 Direct transcript input
- 📊 AI-generated summaries and key points
- 🧠 Interactive quizzes with instant feedback
- 📈 Progress tracking
- 📤 Export functionality (TXT, JSON, clipboard)
- 🎨 Beautiful glassmorphism UI with gradients
- 🌓 Dark mode support
- 📱 Responsive design

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool
- **Axios** - HTTP client
- **CSS3** - Modern styling with animations

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and add your backend API URL

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

## Project Structure

```
client/
├── src/
│   ├── pages/          # Page components
│   ├── ui/             # UI components
│   ├── utils/          # Utilities
│   └── styles.css      # Global styles
├── index.html
└── vite.config.js
```

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:4000)

## License

MIT
