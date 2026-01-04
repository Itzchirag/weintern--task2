# YouTube Clone - Frontend Only

A modern, professional YouTube clone built with React and Vite. **100% Frontend-only** - no backend required! All data is stored locally using browser localStorage.

## 🚀 Features

### Core Features
- ✅ **Real YouTube Thumbnails** - Beautiful, high-quality video thumbnails
- ✅ **Professional Design** - Modern, clean UI inspired by YouTube
- ✅ **Copy Link Functionality** - Copy video links with one click
- ✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile

### Frontend-Only Features (No Backend!)
- 📱 **Local Search** - Search videos by title or channel name (client-side filtering)
- ❤️ **Like Videos** - Save your favorite videos (stored in localStorage)
- ⏰ **Watch Later** - Create a watch later playlist (stored in localStorage)
- 📜 **Watch History** - Automatically tracks videos you click (stored in localStorage)
- 🔍 **Search History** - Remembers your recent searches (stored in localStorage)
- 🎯 **Filter Videos** - Filter by Liked, Watch Later, History, etc.

## 🛠️ Tech Stack

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with animations
- **localStorage** - Client-side data persistence (no backend needed!)

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd youtube-clone
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 🎨 Features in Detail

### Video Cards
- Hover effects with smooth animations
- Video duration badges
- Channel avatars
- Three-dot menu with options:
  - Copy link
  - Save to Watch later
  - Like/Unlike video
- Click to open video on YouTube

### Header
- YouTube-style logo
- Functional search bar with suggestions
- Search history dropdown
- Responsive design

### Sidebar
- Navigation menu (Home, Shorts, Subscriptions, Library)
- Personal section (History, Your videos, Watch later, Liked videos)
- Badge counters showing number of items
- Explore section (Trending, Music, Gaming, Sports)
- Active state highlighting

### Data Storage
All user data is stored in browser localStorage:
- `watchHistory` - Array of watched video IDs
- `likedVideos` - Array of liked video IDs
- `watchLater` - Array of watch later video IDs
- `searchHistory` - Array of recent search queries

## 📁 Project Structure

```
youtube-clone/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Top navigation bar
│   │   ├── Sidebar.jsx         # Left sidebar navigation
│   │   ├── VideoCard.jsx       # Individual video card
│   │   └── VideoGrid.jsx       # Grid of video cards
│   ├── data/
│   │   └── videos.js           # Static video data
│   ├── utils/
│   │   └── localStorage.js     # localStorage utilities
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
└── package.json                # Dependencies
```

## 🎯 Usage

1. **Search Videos**: Type in the search bar to filter videos by title or channel
2. **Like a Video**: Click the three-dot menu → "Save to Liked videos"
3. **Watch Later**: Click the three-dot menu → "Save to Watch later"
4. **Copy Link**: Click the three-dot menu → "Copy link"
5. **View Collections**: Click on "Liked videos", "Watch later", or "History" in the sidebar

## 🔧 Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready to deploy to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).

## 📝 Notes

- This is a **frontend-only** project - no API calls or backend required
- All data persists in browser localStorage
- Video links open on YouTube (external)
- Perfect for learning React, practicing frontend development, or as a portfolio project

## 🎨 Customization

- Add more videos in `src/data/videos.js`
- Customize colors in `src/index.css` (CSS variables)
- Modify components in `src/components/`
- Adjust styling in component CSS files

## 📄 License

This project is open source and available for personal and educational use.

---

**Built with ❤️ using React + Vite**
