# 🎨 Sorting Algorithm Visualizer

An interactive web application that visualizes the **Bubble Sort** algorithm with smooth animations, real-time controls, and a modern dark-mode interface.

![Sorting Visualizer Demo](https://via.placeholder.com/800x400/1f2937/3b82f6?text=Sorting+Algorithm+Visualizer)

## 🚀 Features

- ✨ **Step-by-step Bubble Sort visualization** with color-coded states
- 🎮 **Interactive Controls**: Start, Pause, Resume, Reset, and Generate New Array
- ⚙️ **Adjustable Parameters**:
  - Array size (10-100 elements)
  - Animation speed (1-100%)
- 🎨 **Modern UI/UX**:
  - Dark-mode gradient design
  - Smooth CSS transitions
  - Responsive layout for all devices
  - Glowing effects on active operations
- 📊 **Algorithm Information**: Time/Space complexity and stability details

## 🎯 Color Legend

- 🔵 **Blue** - Unsorted elements
- 🔴 **Red** - Elements being compared
- 🟠 **Amber** - Elements being swapped
- 🟢 **Green** - Sorted elements

## 🛠 Tech Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel
- **Version Control**: Git & GitHub

## 📖 Sorting Algorithm: Bubble Sort

**Bubble Sort** is a simple comparison-based sorting algorithm that repeatedly steps through the list, compares adjacent elements, and swaps them if they're in the wrong order.

### Complexity Analysis

| Metric | Value |
|--------|-------|
| **Time Complexity** | O(n²) |
| **Space Complexity** | O(1) |
| **Stability** | Stable |
| **Best Case** | O(n) (already sorted) |
| **Worst Case** | O(n²) (reverse sorted) |

### How It Works

1. Compare adjacent elements in the array
2. If they're in the wrong order, swap them
3. Repeat until no more swaps are needed
4. Each pass "bubbles" the largest unsorted element to its correct position

## 💻 Local Development

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/sorting-visualizer.git
   cd sorting-visualizer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 🌐 Live Demo

🔗 **[View Live Demo](https://your-app.vercel.app)**

## 📂 Project Structure

```
sorting-visualizer/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── favicon.ico
├── src/
│   ├── App.js          # Main component with sorting logic
│   ├── index.js        # Entry point
│   └── index.css       # Global styles
├── package.json
├── .gitignore
└── README.md
```

## 🚀 Deployment on Vercel

### Method 1: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click **"New Project"**
4. Import your GitHub repository
5. Vercel will auto-detect settings
6. Click **"Deploy"**

### Method 2: Vercel CLI

```bash
npm install -g vercel
vercel
```

## 🎮 How to Use

1. **Generate Array** - Click "New Array" to create a random array
2. **Adjust Settings** - Use sliders to change array size and animation speed
3. **Start Sorting** - Click "Start Sorting" to begin the visualization
4. **Pause/Resume** - Pause at any time to study the algorithm's behavior
5. **Reset** - Stop the current sort and return to the unsorted state

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] Add more sorting algorithms (Quick Sort, Merge Sort, Insertion Sort)
- [ ] Algorithm comparison mode
- [ ] Sound effects for swaps
- [ ] Step-by-step code explanation
- [ ] Export visualization as video/GIF
- [ ] Custom array input

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Inspired by sorting algorithm educational resources
- Built as part of a full-stack development project
- Special thanks to the open-source community

---

⭐ **Star this repo** if you find it helpful!

📧 **Questions?** Open an issue or reach out!

Made with ❤️ and React