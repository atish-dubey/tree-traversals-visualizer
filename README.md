# 🌳 Tree Traversals Visualizer

An interactive web application for learning and visualizing tree traversal algorithms with beautiful animations and comprehensive educational content.

## 🚀 Live Demo

[**Try the Tree Traversal Visualizer**](https://tree-traversals-visualizer.vercel.app/)

## ✨ Features

### 🎯 Core Functionality
- **Interactive Tree Visualization** - SVG-based tree rendering with smooth animations
- **Multiple Traversal Algorithms**:
  - **Depth-First Search (DFS)**: Preorder, Inorder, Postorder
  - **Breadth-First Search (BFS)**: Level Order
- **Animated Step-by-Step Execution** - Watch nodes highlight in real-time
- **Dual Tree Generation**:
  - Random tree generator with adjustable size (3-15 nodes)
  - Manual input using level-order format

### 🎨 User Experience
- **Light/Dark Theme Toggle** with persistent storage
- **Fully Responsive Design** - Works on mobile, tablet, and desktop
- **Results Dashboard** - View traversal order in tables with statistics
- **Educational Theory Modal** - Learn algorithm concepts with detailed explanations
- **Modern UI/UX** - Clean, intuitive interface built with TailwindCSS

### 📊 Educational Content
- **Algorithm Explanations** - Theory, use cases, and complexity analysis
- **Visual Learning** - Perfect for students and non-programmers
- **Real-time Statistics** - Track traversal progress and timing
- **Interactive Examples** - Hands-on learning experience

## 🛠️ Tech Stack

- **Frontend**: React.js 18.2.0 with JavaScript (.jsx)
- **Build Tool**: Vite 4.4.5
- **Styling**: TailwindCSS 3.3.3
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or pnpm

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/atish-dubey/tree-traversals-visualizer.git
   cd tree-traversals-visualizer
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   pnpm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
# or
pnpm run build
```

## 🎮 How to Use

### 1. Generate a Tree
- **Random Generation**: Use the slider to select tree size (3-15 nodes) and click "Generate Random Tree"
- **Manual Input**: Click "Manual Input" and enter values in level-order format
  - Example: `1,2,3,null,4,5,6`
  - Use `null` for empty nodes

### 2. Run Traversal Algorithms
- Click any traversal button to start animation:
  - **Preorder (DFS)**: Root → Left → Right
  - **Inorder (DFS)**: Left → Root → Right  
  - **Postorder (DFS)**: Left → Right → Root
  - **Level Order (BFS)**: Level by level traversal

### 3. View Results
- Watch real-time node highlighting during traversal
- Check the results panel for:
  - Traversal order table
  - Statistics and timing
  - Complete traversal sequence

### 4. Learn Theory
- Click the "Theory" button to open educational modal
- Learn about each algorithm's:
  - How it works
  - Use cases and applications
  - Time and space complexity

## 📁 Project Structure

```
tree-traversal-visualizer/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── ControlPanel.jsx      # Tree generation and algorithm controls
│   │   ├── TreeVisualizer.jsx    # Main tree visualization component
│   │   ├── TreeNode.jsx          # Individual tree node component
│   │   ├── ResultsPanel.jsx      # Results display and statistics
│   │   └── TheoryModal.jsx       # Educational content modal
│   ├── App.jsx                   # Main application component
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global styles and Tailwind imports
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Key Components

#### TreeVisualizer
- Handles SVG tree rendering
- Manages node positioning and layout
- Controls traversal animations

#### ControlPanel
- Tree generation (random and manual)
- Algorithm selection and execution
- User input validation

#### ResultsPanel
- Displays traversal results in table format
- Shows statistics and metrics
- Provides traversal sequence visualization

## 🎯 Algorithm Details

### Depth-First Search (DFS)

#### Preorder Traversal
- **Pattern**: Root → Left → Right
- **Use Cases**: Tree copying, prefix expressions
- **Complexity**: O(n) time, O(h) space

#### Inorder Traversal  
- **Pattern**: Left → Root → Right
- **Use Cases**: BST sorted output, expression evaluation
- **Complexity**: O(n) time, O(h) space

#### Postorder Traversal
- **Pattern**: Left → Right → Root
- **Use Cases**: Tree deletion, directory size calculation
- **Complexity**: O(n) time, O(h) space

### Breadth-First Search (BFS)

#### Level Order Traversal
- **Pattern**: Level by level, left to right
- **Use Cases**: Shortest path, tree serialization
- **Complexity**: O(n) time, O(w) space (w = max width)


## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Made with ❤️ for computer science education**

⭐ **Star this repository if you found it helpful!**