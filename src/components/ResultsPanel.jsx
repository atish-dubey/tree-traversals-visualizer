import React from 'react';
import { BarChart3, List, Clock } from 'lucide-react';

const ResultsPanel = ({ results, algorithm }) => {
  const algorithmNames = {
    preorder: 'Preorder (Root → Left → Right)',
    inorder: 'Inorder (Left → Root → Right)',
    postorder: 'Postorder (Left → Right → Root)',
    levelorder: 'Level Order (BFS)'
  };

  const algorithmColors = {
    preorder: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    inorder: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
    postorder: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
    levelorder: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
  };

  return (
    <div className="space-y-6">
      {/* Results Table */}
      <div className="panel">
        <div className="flex items-center mb-4">
          <List className="w-5 h-5 mr-2 text-gray-600 dark:text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Traversal Results
          </h3>
        </div>
        
        {algorithm && (
          <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${algorithmColors[algorithm] || 'bg-gray-100 text-gray-800'}`}>
            {algorithmNames[algorithm] || algorithm}
          </div>
        )}
        
        {results.length > 0 ? (
          <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-600">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-600">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Order
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Node Value
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-600">
                {results.map((result, index) => (
                  <tr key={result.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      {result.order}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                      {result.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Run a traversal algorithm to see results</p>
          </div>
        )}
      </div>

      {/* Statistics */}
      {results.length > 0 && (
        <div className="panel">
          <div className="flex items-center mb-4">
            <Clock className="w-5 h-5 mr-2 text-gray-600 dark:text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Statistics
            </h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {results.length}
              </div>
              <div className="text-sm text-blue-600 dark:text-blue-400">
                Total Nodes
              </div>
            </div>
            
            <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {results.length}s
              </div>
              <div className="text-sm text-green-600 dark:text-green-400">
                Animation Time
              </div>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              Traversal Sequence:
            </div>
            <div className="text-lg font-mono text-gray-900 dark:text-white">
              {results.map(r => r.value).join(' → ')}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsPanel;