import React from 'react';
import { X, BookOpen, ArrowRight } from 'lucide-react';

const TheoryModal = ({ onClose }) => {
  const algorithms = [
    {
      name: 'Preorder Traversal (DFS)',
      description: 'Visit root first, then recursively traverse left subtree, followed by right subtree.',
      pattern: 'Root → Left → Right',
      useCase: 'Creating a copy of the tree, prefix expression evaluation.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h) where h is height'
    },
    {
      name: 'Inorder Traversal (DFS)',
      description: 'Recursively traverse left subtree, visit root, then traverse right subtree.',
      pattern: 'Left → Root → Right',
      useCase: 'Binary Search Trees give sorted order, expression tree evaluation.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h) where h is height'
    },
    {
      name: 'Postorder Traversal (DFS)',
      description: 'Recursively traverse left and right subtrees, then visit root.',
      pattern: 'Left → Right → Root',
      useCase: 'Deleting nodes, calculating directory sizes, postfix expressions.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h) where h is height'
    },
    {
      name: 'Level Order Traversal (BFS)',
      description: 'Visit nodes level by level from left to right using a queue.',
      pattern: 'Level by Level',
      useCase: 'Finding shortest path, serialization, level-wise processing.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(w) where w is max width'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <BookOpen className="w-6 h-6 mr-3 text-blue-600 dark:text-blue-400" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Tree Traversal Theory
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              What is Tree Traversal?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Tree traversal is the process of visiting each node in a tree data structure exactly once in a systematic way. 
              There are two main categories: Depth-First Search (DFS) which goes deep before going wide, and 
              Breadth-First Search (BFS) which explores level by level.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {algorithms.map((algo, index) => (
              <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-5 hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-3">
                  <div className={`w-3 h-3 rounded-full mr-3 ${
                    index === 0 ? 'bg-purple-500' :
                    index === 1 ? 'bg-indigo-500' :
                    index === 2 ? 'bg-pink-500' : 'bg-green-500'
                  }`}></div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {algo.name}
                  </h4>
                </div>
                
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                  {algo.description}
                </p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <ArrowRight className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="font-medium text-gray-700 dark:text-gray-300">Pattern:</span>
                    <span className="ml-2 text-gray-600 dark:text-gray-400">{algo.pattern}</span>
                  </div>
                  
                  <div className="flex items-start">
                    <ArrowRight className="w-4 h-4 mr-2 mt-0.5 text-green-500" />
                    <span className="font-medium text-gray-700 dark:text-gray-300">Use Case:</span>
                    <span className="ml-2 text-gray-600 dark:text-gray-400">{algo.useCase}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Time:</span>
                      <span className="ml-1 text-gray-600 dark:text-gray-400 font-mono text-xs">{algo.timeComplexity}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Space:</span>
                      <span className="ml-1 text-gray-600 dark:text-gray-400 font-mono text-xs">{algo.spaceComplexity}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
              💡 Pro Tips:
            </h4>
            <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
              <li>• DFS uses recursion (or stack) and is memory efficient for deep trees</li>
              <li>• BFS uses a queue and is better for finding shortest paths</li>
              <li>• Inorder traversal of BST gives sorted sequence</li>
              <li>• Preorder is useful for tree serialization</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700 rounded-b-xl">
          <button
            onClick={onClose}
            className="control-button bg-blue-500 hover:bg-blue-600 text-white"
          >
            Got it! Let's visualize
          </button>
        </div>
      </div>
    </div>
  );
};

export default TheoryModal;