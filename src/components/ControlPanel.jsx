import React, { useState } from 'react';
import { Shuffle, Play, Square, Settings } from 'lucide-react';

const ControlPanel = ({ onTreeGenerate, onTraversal, treeData, isTraversing, setIsTraversing }) => {
  const [treeSize, setTreeSize] = useState(7);
  const [manualInput, setManualInput] = useState('');
  const [showManualInput, setShowManualInput] = useState(false);

  // Generate random tree with proper node count
  const generateRandomTree = () => {
    const values = [];
    const usedValues = new Set();
    
    // Generate unique random values
    while (values.length < treeSize) {
      const value = Math.floor(Math.random() * 99) + 1;
      if (!usedValues.has(value)) {
        values.push(value);
        usedValues.add(value);
      }
    }

    // Build tree using level-order insertion to ensure all nodes are included
    const buildTreeFromArray = (arr) => {
      if (!arr.length) return null;
      
      const root = { id: `node-${arr[0]}`, value: arr[0], children: [] };
      const queue = [root];
      let i = 1;
      
      while (queue.length && i < arr.length) {
        const node = queue.shift();
        
        // Add left child
        if (i < arr.length) {
          const leftChild = { id: `node-${arr[i]}`, value: arr[i], children: [] };
          node.children.push(leftChild);
          queue.push(leftChild);
          i++;
        }
        
        // Add right child
        if (i < arr.length) {
          const rightChild = { id: `node-${arr[i]}`, value: arr[i], children: [] };
          node.children.push(rightChild);
          queue.push(rightChild);
          i++;
        }
      }
      
      return root;
    };

    const tree = buildTreeFromArray(values);
    onTreeGenerate(tree);
  };

  // Parse manual input with better error handling
  const parseManualInput = () => {
    try {
      if (!manualInput.trim()) {
        alert('Please enter tree values');
        return;
      }

      // Parse input: "1,2,3,null,4,5" (level order)
      const values = manualInput.split(',').map(v => {
        const trimmed = v.trim().toLowerCase();
        return trimmed === 'null' || trimmed === '' ? null : parseInt(trimmed);
      });
      
      if (values.length === 0 || values[0] === null || isNaN(values[0])) {
        alert('Invalid input format. First value cannot be null or empty.');
        return;
      }

      const buildTree = (values) => {
        if (!values.length || values[0] === null) return null;
        
        const root = { id: `node-${values[0]}`, value: values[0], children: [] };
        const queue = [root];
        let i = 1;
        
        while (queue.length && i < values.length) {
          const node = queue.shift();
          
          // Left child
          if (i < values.length && values[i] !== null && !isNaN(values[i])) {
            const leftChild = { id: `node-${values[i]}`, value: values[i], children: [] };
            node.children.push(leftChild);
            queue.push(leftChild);
          }
          i++;
          
          // Right child
          if (i < values.length && values[i] !== null && !isNaN(values[i])) {
            const rightChild = { id: `node-${values[i]}`, value: values[i], children: [] };
            node.children.push(rightChild);
            queue.push(rightChild);
          }
          i++;
        }
        
        return root;
      };

      const tree = buildTree(values);
      if (tree) {
        onTreeGenerate(tree);
        setShowManualInput(false);
        setManualInput('');
      } else {
        alert('Failed to create tree from input');
      }
    } catch (error) {
      alert('Invalid input format. Use: 1,2,3,null,4,5 (comma-separated values)');
    }
  };

  // Traversal algorithms with proper error handling
  const runTraversal = (algorithm) => {
    if (!treeData || isTraversing) return;

    const results = [];
    
    const preorder = (node) => {
      if (!node) return;
      results.push({ id: node.id, value: node.value, order: results.length + 1 });
      node.children?.forEach(preorder);
    };

    const inorder = (node) => {
      if (!node) return;
      // For binary trees: left, root, right
      if (node.children?.length > 0) {
        inorder(node.children[0]); // Left child
      }
      results.push({ id: node.id, value: node.value, order: results.length + 1 });
      if (node.children?.length > 1) {
        inorder(node.children[1]); // Right child
      }
    };

    const postorder = (node) => {
      if (!node) return;
      node.children?.forEach(postorder);
      results.push({ id: node.id, value: node.value, order: results.length + 1 });
    };

    const levelOrder = (root) => {
      if (!root) return;
      const queue = [root];
      while (queue.length) {
        const node = queue.shift();
        results.push({ id: node.id, value: node.value, order: results.length + 1 });
        node.children?.forEach(child => queue.push(child));
      }
    };

    switch (algorithm) {
      case 'preorder':
        preorder(treeData);
        break;
      case 'inorder':
        inorder(treeData);
        break;
      case 'postorder':
        postorder(treeData);
        break;
      case 'levelorder':
        levelOrder(treeData);
        break;
      default:
        return;
    }

    if (results.length > 0) {
      onTraversal(algorithm, results);
      setIsTraversing(true);
    }
  };

  return (
    <div className="space-y-6">
      {/* Tree Generation */}
      <div className="panel">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Generate Tree
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Tree Size: {treeSize} nodes
            </label>
            <input
              type="range"
              min="3"
              max="15"
              value={treeSize}
              onChange={(e) => setTreeSize(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
          </div>
          
          <button
            onClick={generateRandomTree}
            className="control-button w-full bg-blue-500 hover:bg-blue-600 text-white"
          >
            <Shuffle className="w-4 h-4 mr-2" />
            Generate Random Tree ({treeSize} nodes)
          </button>
          
          <button
            onClick={() => setShowManualInput(!showManualInput)}
            className="control-button w-full bg-gray-500 hover:bg-gray-600 text-white"
          >
            <Settings className="w-4 h-4 mr-2" />
            Manual Input
          </button>
          
          {showManualInput && (
            <div className="space-y-2">
              <label className="block text-xs text-gray-600 dark:text-gray-400">
                Enter values in level-order format (use 'null' for empty nodes):
              </label>
              <input
                type="text"
                placeholder="e.g., 1,2,3,null,4,5,6"
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              />
              <div className="flex space-x-2">
                <button
                  onClick={parseManualInput}
                  className="control-button flex-1 bg-green-500 hover:bg-green-600 text-white text-sm"
                >
                  Create Tree
                </button>
                <button
                  onClick={() => {
                    setShowManualInput(false);
                    setManualInput('');
                  }}
                  className="control-button flex-1 bg-gray-400 hover:bg-gray-500 text-white text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Traversal Controls */}
      <div className="panel">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Tree Traversal
        </h3>
        
        <div className="grid grid-cols-1 gap-2">
          <button
            onClick={() => runTraversal('preorder')}
            disabled={!treeData || isTraversing}
            className="control-button bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white"
          >
            <Play className="w-4 h-4 mr-2" />
            Preorder (DFS)
          </button>
          
          <button
            onClick={() => runTraversal('inorder')}
            disabled={!treeData || isTraversing}
            className="control-button bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white"
          >
            <Play className="w-4 h-4 mr-2" />
            Inorder (DFS)
          </button>
          
          <button
            onClick={() => runTraversal('postorder')}
            disabled={!treeData || isTraversing}
            className="control-button bg-pink-500 hover:bg-pink-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white"
          >
            <Play className="w-4 h-4 mr-2" />
            Postorder (DFS)
          </button>
          
          <button
            onClick={() => runTraversal('levelorder')}
            disabled={!treeData || isTraversing}
            className="control-button bg-green-500 hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white"
          >
            <Play className="w-4 h-4 mr-2" />
            Level Order (BFS)
          </button>
        </div>
        
        {isTraversing && (
          <div className="mt-4 flex items-center justify-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
            <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
              Traversing...
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ControlPanel;