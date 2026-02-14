# 🇮🇳 India Colleges Explorer

A modern, interactive React application for exploring colleges across India. This project visualizes geographically distributed college data with state-level drill-downs, filtering, and a premium "glassmorphism" UI.

![Project Preview](/placeholder-image) <!-- Add a screenshot if available -->

## ✨ Features

- **Interactive Map**: 
    - Smooth zoom-to-state animations.
    - Clean state boundaries in initial view (optimized GeoJSON).
    - Detailed district boundaries upon state selection.
- **Advanced Filtering**: 
    - Filter by College Type: **Central**, **State**, **Private**.
    - Global Search (Name, City, State) with live results.
- **Marker Clustering**: Efficiently handles large datasets with clustered markers that expand on zoom.
- **Premium UI**: 
    - Dark Mode & "Noir" Black & White Theme.
    - Glassmorphism effects (blur, transparency).
    - Responsive Collapsible Sidebar.
    - Rich interactive tooltips.
- **Data Visualization**:
    - Color-coded pins (🔴 Central, 🔵 State, 🟢 Private).
    - Dynamic stats in sidebar.

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Mapping**: [Leaflet](https://leafletjs.com/) + [React Leaflet](https://react-leaflet.js.org/)
- **Styling**: [TailwindCSS](https://tailwindcss.com/)
- **Data**: GeoJSON (India States & Districts) + JSON Data
- **Utils**: `react-leaflet-cluster`, `react-router-dom`

## 🚀 Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/india-colleges-explorer.git
   cd india-colleges-explorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📂 Project Structure

```
├── public/
│   ├── data/               # GeoJSON files (India, States) & lists
│   └── vite.svg
├── src/
│   ├── components/         # React components (MapView, Sidebar, etc.)
│   ├── data/               # College data (colleges.json)
│   ├── hooks/              # Custom hooks (useMapState, useColleges)
│   ├── App.jsx             # Main application layout
│   └── main.jsx            # Entry point
├── scripts/                # Utility scripts (e.g., GeoJSON merging)
└── index.html
```

## 🎨 Themes

Checked out the bottom-left corner controls!
- **Dark Mode**: High-contrast dark theme (Default).
- **Light Mode**: Clean, bright interface.
- **B&W Mode**: A "Noir" grayscale theme for focused data visualization.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
