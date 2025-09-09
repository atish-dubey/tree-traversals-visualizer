import React, { useEffect, useRef, useState } from 'react';
import TreeNode from './TreeNode';

const TreeVisualizer = ({ treeData, traversalResults, isTraversing, setIsTraversing }) => {
  const svgRef = useRef(null);
  const [nodePositions, setNodePositions] = useState({});
  const [currentStep, setCurrentStep] = useState(-1);
  const [visitedNodes, setVisitedNodes] = useState(new Set());

  // Calculate tree layout positions
  useEffect(() => {
    if (!treeData) return;

    const positions = {};
    const svgWidth = 600;
    const svgHeight = 400;
    const levelHeight = 80;
    
    // Calculate positions for each node using level-order traversal
    const calculatePositions = (node, level = 0, position = 0, levelWidth = 1) => {
      if (!node) return;
      
      const x = (svgWidth / (levelWidth + 1)) * (position + 1);
      const y = 60 + level * levelHeight;
      
      positions[node.id] = { x, y };
      
      if (node.children && node.children.length > 0) {
        const childrenCount = node.children.length;
        node.children.forEach((child, index) => {
          calculatePositions(child, level + 1, position * childrenCount + index, levelWidth * childrenCount);
        });
      }
    };

    calculatePositions(treeData);
    setNodePositions(positions);
  }, [treeData]);

  // Animate traversal
  useEffect(() => {
    if (!traversalResults || !traversalResults.length || !isTraversing) return;

    let timeoutId;
    let stepIndex = 0;
    
    const animateStep = () => {
      if (stepIndex < traversalResults.length) {
        setCurrentStep(stepIndex);
        const currentResult = traversalResults[stepIndex];
        if (currentResult && currentResult.id) {
          setVisitedNodes(prev => new Set([...prev, currentResult.id]));
        }
        stepIndex++;
        timeoutId = setTimeout(animateStep, 1000);
      } else {
        setIsTraversing(false);
        setTimeout(() => {
          setCurrentStep(-1);
          setVisitedNodes(new Set());
        }, 2000);
      }
    };

    animateStep();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [traversalResults, isTraversing, setIsTraversing]);

  const renderEdges = () => {
    if (!treeData || !nodePositions) return null;

    const edges = [];
    
    const collectEdges = (node) => {
      if (!node || !node.children) return;
      
      node.children.forEach(child => {
        const parentPos = nodePositions[node.id];
        const childPos = nodePositions[child.id];
        
        if (parentPos && childPos) {
          edges.push(
            <line
              key={`${node.id}-${child.id}`}
              x1={parentPos.x}
              y1={parentPos.y}
              x2={childPos.x}
              y2={childPos.y}
              className="tree-edge stroke-gray-400 dark:stroke-gray-500"
              strokeWidth="2"
            />
          );
        }
        
        collectEdges(child);
      });
    };

    collectEdges(treeData);
    return edges;
  };

  const renderNodes = () => {
    if (!treeData || !nodePositions) return null;

    const nodes = [];
    
    const collectNodes = (node) => {
      if (!node) return;
      
      const position = nodePositions[node.id];
      if (position) {
        const currentResult = traversalResults && traversalResults[currentStep];
        const isCurrent = currentStep >= 0 && currentResult && currentResult.id === node.id;
        const isVisited = visitedNodes.has(node.id);
        
        nodes.push(
          <TreeNode
            key={node.id}
            node={node}
            position={position}
            isCurrent={isCurrent}
            isVisited={isVisited}
          />
        );
      }
      
      if (node.children) {
        node.children.forEach(collectNodes);
      }
    };

    collectNodes(treeData);
    return nodes;
  };

  if (!treeData) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
            <span className="text-2xl">🌳</span>
          </div>
          <p>Generate a tree to start visualization</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        width="100%"
        height="400"
        viewBox="0 0 600 400"
        className="border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900"
      >
        {renderEdges()}
        {renderNodes()}
      </svg>
      
      {isTraversing && traversalResults && (
        <div className="absolute top-4 right-4 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium">
          Step: {currentStep + 1} / {traversalResults.length}
        </div>
      )}
    </div>
  );
};

export default TreeVisualizer;