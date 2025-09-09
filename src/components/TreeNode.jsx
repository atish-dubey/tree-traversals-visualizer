import React from 'react';

const TreeNode = ({ node, position, isCurrent, isVisited }) => {
  const getNodeColor = () => {
    if (isCurrent) {
      return 'bg-yellow-400 border-yellow-500 text-yellow-900 animate-pulse';
    } else if (isVisited) {
      return 'bg-green-400 border-green-500 text-green-900';
    } else {
      return 'bg-blue-400 border-blue-500 text-blue-900 hover:bg-blue-300';
    }
  };

  return (
    <g>
      <circle
        cx={position.x}
        cy={position.y}
        r="24"
        className={`transition-all duration-500 ${getNodeColor()} ${
          isCurrent ? 'animate-bounce-subtle' : ''
        }`}
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="2"
      />
      <text
        x={position.x}
        y={position.y}
        textAnchor="middle"
        dominantBaseline="middle"
        className="text-sm font-semibold fill-current pointer-events-none"
        fill={isCurrent ? '#7c2d12' : isVisited ? '#14532d' : '#1e3a8a'}
      >
        {node.value}
      </text>
    </g>
  );
};

export default TreeNode;