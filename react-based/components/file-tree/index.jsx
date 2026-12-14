import { useState } from 'react'
import './style.css'

const fileTree = {
  id: 'project',
  name: 'interview-project',
  type: 'folder',
  children: [
    {
      id: 'src',
      name: 'src',
      type: 'folder',
      children: [
        {
          id: 'components',
          name: 'components',
          type: 'folder',
          children: [
            { id: 'button', name: 'Button.jsx', type: 'file' },
            { id: 'search', name: 'Search.jsx', type: 'file' },
          ],
        },
        { id: 'app', name: 'App.jsx', type: 'file' },
        { id: 'styles', name: 'styles.css', type: 'file' },
      ],
    },
    {
      id: 'public',
      name: 'public',
      type: 'folder',
      children: [{ id: 'icon', name: 'favicon.svg', type: 'file' }],
    },
    { id: 'package', name: 'package.json', type: 'file' },
    { id: 'readme', name: 'README.md', type: 'file' },
  ],
}

function TreeNode({ node, depth, expanded, onToggle, selected, onSelect }) {
  const isFolder = node.type === 'folder'
  const isExpanded = expanded.has(node.id)

  return (
    <li className="tree-node" role="none">
      <button
        className={`tree-row ${isFolder ? 'folder-row' : 'file-row'} ${selected === node.id ? 'selected' : ''}`}
        type="button"
        role="treeitem"
        aria-expanded={isFolder ? isExpanded : undefined}
        aria-selected={selected === node.id}
        style={{ paddingInlineStart: `${12 + depth * 20}px` }}
        onClick={() => (isFolder ? onToggle(node.id) : onSelect(node.id))}
      >
        <span className="tree-caret" aria-hidden="true">{isFolder ? (isExpanded ? '▾' : '▸') : ''}</span>
        <span className={`tree-icon ${isFolder ? 'folder-icon' : 'file-icon'}`} aria-hidden="true">
          {isFolder ? (isExpanded ? '▰' : '▱') : '·'}
        </span>
        <span>{node.name}</span>
      </button>
      {isFolder && isExpanded && (
        <ul className="tree-children" role="group">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              expanded={expanded}
              onToggle={onToggle}
              selected={selected}
              onSelect={onSelect}
            />
          ))}
        </ul>
      )}
    </li>
  )
}

function FileTree() {
  const [expanded, setExpanded] = useState(() => new Set(['project', 'src', 'components']))
  const [selected, setSelected] = useState(null)

  function toggleFolder(folderId) {
    setExpanded((current) => {
      const next = new Set(current)
      if (next.has(folderId)) next.delete(folderId)
      else next.add(folderId)
      return next
    })
  }

  return (
    <div className="file-tree-demo">
      <div className="tree-window-bar">
        <span>PROJECT FILES</span>
        <span>4 folders / 7 files</span>
      </div>
      <ul className="file-tree" role="tree" aria-label="Project files">
        <TreeNode
          node={fileTree}
          depth={0}
          expanded={expanded}
          onToggle={toggleFolder}
          selected={selected}
          onSelect={setSelected}
        />
      </ul>
      <p className="tree-selection" aria-live="polite">
        {selected ? `Selected: ${findNodeName(fileTree, selected)}` : 'Select a file or expand a folder.'}
      </p>
    </div>
  )
}

function findNodeName(node, nodeId) {
  if (node.id === nodeId) return node.name
  for (const child of node.children ?? []) {
    const found = findNodeName(child, nodeId)
    if (found) return found
  }
  return ''
}

export default FileTree