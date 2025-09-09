import React, { useState, useEffect } from 'react';
import { Moon, Sun, Github, Info } from 'lucide-react';
import TreeVisualizer from './components/TreeVisualizer';
import ControlPanel from './components/ControlPanel';
import ResultsPanel from './components/ResultsPanel';
import TheoryModal from './components/TheoryModal';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  
  const [showTheory, setShowTheory] = useState(false);
  const [treeData, setTreeData] = useState(null);
  const [traversalResults, setTraversalResults] = useState([]);
  const [isTraversing, setIsTraversing] = useState(false);
  const [currentAlgorithm, setCurrentAlgorithm] = useState('');

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-all duration-300">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Tree Traversal Visualizer
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Learn DFS & BFS algorithms with interactive animations
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowTheory(true)}
                className="control-button bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800"
              >
                <Info className="w-4 h-4 mr-2" />
                Theory
              </button>
              
              <button
                onClick={toggleDarkMode}
                className="control-button bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              
              <a
                href="https://github.com/atish-dubey/tree-traversals-visualizer"
                target="_blank"
                rel="noopener noreferrer"
                className="control-button bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Control Panel */}
          <div className="lg:col-span-3">
            <ControlPanel
              onTreeGenerate={setTreeData}
              onTraversal={(algorithm, results) => {
                setCurrentAlgorithm(algorithm);
                setTraversalResults(results);
              }}
              treeData={treeData}
              isTraversing={isTraversing}
              setIsTraversing={setIsTraversing}
            />
          </div>

          {/* Tree Visualization */}
          <div className="lg:col-span-6">
            <div className="panel min-h-[500px]">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Tree Visualization
              </h2>
              <TreeVisualizer
                treeData={treeData}
                traversalResults={traversalResults}
                isTraversing={isTraversing}
                setIsTraversing={setIsTraversing}
              />
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-3">
            <ResultsPanel
              results={traversalResults}
              algorithm={currentAlgorithm}
            />
          </div>
        </div>
      </main>

      {/* Theory Modal */}
      {showTheory && (
        <TheoryModal onClose={() => setShowTheory(false)} />
      )}
    </div>
  );
}

export default App;