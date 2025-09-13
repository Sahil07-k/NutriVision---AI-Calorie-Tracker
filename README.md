# NutriVision — Calorie Tracker

A modern web application for instant nutritional analysis from food images. Upload photos of your meals and get detailed nutritional information powered by AI analysis.

## Features
- 🎨 **Modern UI with Dark/Light Themes**
  - Sleek, responsive design that works on all devices
  - Dark/light mode toggle with smooth transitions
  - Persistent theme preference saved in localStorage
  
- 📸 **Image Processing**
  - Direct image upload from device
  - Future support for camera capture (coming soon)
  - Secure image hosting via imgbb API
  
- 🔍 **AI-Powered Analysis**
  - Instant food recognition
  - Detailed nutritional breakdown per item
  - Calories, protein, carbs, and fats calculations
  
- 📊 **Visual Results**
  - Clean card-based layout for each food item
  - Progress circle indicators for calorie context
  - Smooth animations and transitions
  
- 🌐 **Technical Features**
  - Smooth scrolling navigation
  - Responsive design with CSS Grid and Flexbox
  - Modular JavaScript with async/await patterns
  - Error handling and loading states

## Files
- `index.html` — Main page and UI skeleton.
- `style.css` — Styling.
- `script.js` — Client-side logic for theme toggling, image upload (imgbb), and analysis (Groq/OpenAI-like API). Update API keys here if you plan to run the app locally.
- `assets/` — Fonts, icons, and images used by the site.

## Local usage
1. Open the project folder in File Explorer and double-click `index.html` to open it in your default browser.

2. (Optional: run a simple static server) If you prefer to serve files instead of opening directly, use PowerShell and Python 3:

```powershell
# from the project root (f:\C)
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

3. Click "Upload Image" and choose a food photo. The app uploads the image (imgbb) and then calls the analysis API — check `script.js` for the configured API keys and endpoints.

## Technical Details & Considerations

### API Integration
- **Image Upload**: Uses imgbb API for reliable image hosting
- **Analysis**: Powered by Groq's API with llama-4-scout model
- **Security**: API keys in `script.js` should be moved to environment variables for production

### Browser Support
- **Modern Browsers**: Full support in latest Chrome, Firefox, Safari, Edge
- **CSS Features**: Uses modern CSS including:
  - CSS Grid and Flexbox for layouts
  - CSS Variables for theming
  - `scroll-behavior: smooth` for navigation
  - `backdrop-filter` for glass effects
- **JavaScript**: ES6+ features including async/await, modules
- **Progressive Enhancement**: Core features work without JS enabled

### Performance
- Optimized image handling and lazy loading
- Minimal dependencies (no external frameworks)
- Efficient DOM updates using modern APIs
- Smooth animations with CSS transitions

### Accessibility
- ARIA labels on interactive elements
- Semantic HTML structure
- Keyboard navigation support
- High contrast theme support
- Screen reader friendly content structure


## Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Contact
For changes or additions, open an issue or update the files locally and create a PR.
