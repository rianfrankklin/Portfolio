import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Code2, Github } from 'lucide-react';

// Exact verified code files from rianfrankklin/DSA and rianfrankklin/Leetcode
const PRACTICE_ITEMS = [
  // LeetCode
  {
    repo: 'Leetcode',
    file: '1. Two Sum.py',
    title: '#1 Two Sum',
    topic: 'LeetCode',
    lang: 'Python',
    url: 'https://github.com/rianfrankklin/Leetcode/blob/main/1.%20Two%20Sum.py',
  },
  {
    repo: 'Leetcode',
    file: '2. Add Two Numbers.c',
    title: '#2 Add Two Numbers',
    topic: 'LeetCode',
    lang: 'C',
    url: 'https://github.com/rianfrankklin/Leetcode/blob/main/2.%20Add%20Two%20Numbers.c',
  },
  // Linear Structures
  {
    repo: 'DSA',
    file: 'Array .c',
    title: 'Array Operations',
    topic: 'Linear',
    lang: 'C',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/Array%20.c',
  },
  {
    repo: 'DSA',
    file: 'Singly_Linked_List (1).c',
    title: 'Singly Linked List',
    topic: 'Linear',
    lang: 'C',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/Singly_Linked_List%20(1).c',
  },
  {
    repo: 'DSA',
    file: 'Doubly_Linked_List (1).c',
    title: 'Doubly Linked List',
    topic: 'Linear',
    lang: 'C',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/Doubly_Linked_List%20(1).c',
  },
  {
    repo: 'DSA',
    file: 'Circular_List (1).c',
    title: 'Circular Linked List',
    topic: 'Linear',
    lang: 'C',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/Circular_List%20(1).c',
  },
  {
    repo: 'DSA',
    file: 'Stack .c',
    title: 'Stack',
    topic: 'Linear',
    lang: 'C',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/Stack%20.c',
  },
  {
    repo: 'DSA',
    file: 'Queue (1).c',
    title: 'Queue',
    topic: 'Linear',
    lang: 'C',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/Queue%20(1).c',
  },
  // Trees
  {
    repo: 'DSA',
    file: 'BT .c',
    title: 'Binary Tree',
    topic: 'Trees',
    lang: 'C',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/BT%20.c',
  },
  {
    repo: 'DSA',
    file: 'BST .c',
    title: 'Binary Search Tree',
    topic: 'Trees',
    lang: 'C',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/BST%20.c',
  },
  {
    repo: 'DSA',
    file: 'AVL__Tree.c',
    title: 'AVL Tree',
    topic: 'Trees',
    lang: 'C',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/AVL__Tree.c',
  },
  // Graphs
  {
    repo: 'DSA',
    file: 'representation_of_graphs.cpp',
    title: 'Graph Representations',
    topic: 'Graphs',
    lang: 'C++',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/representation_of_graphs.cpp',
  },
  {
    repo: 'DSA',
    file: 'BFS_DFS.cpp',
    title: 'BFS & DFS',
    topic: 'Graphs',
    lang: 'C++',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/BFS_DFS.cpp',
  },
  {
    repo: 'DSA',
    file: 'traversal_algorithms.cpp',
    title: 'Graph Traversal Algorithms',
    topic: 'Graphs',
    lang: 'C++',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/traversal_algorithms.cpp',
  },
  {
    repo: 'DSA',
    file: 'connected_components.cpp',
    title: 'Connected Components',
    topic: 'Graphs',
    lang: 'C++',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/connected_components.cpp',
  },
  {
    repo: 'DSA',
    file: 'detect_cycle.cpp',
    title: 'Cycle Detection',
    topic: 'Graphs',
    lang: 'C++',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/detect_cycle.cpp',
  },
  // Sorting & Recursion
  {
    repo: 'DSA',
    file: 'Sorting.cpp',
    title: 'Sorting Algorithms',
    topic: 'Algorithms',
    lang: 'C++',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/Sorting.cpp',
  },
  {
    repo: 'DSA',
    file: 'Recursion .c',
    title: 'Recursion',
    topic: 'Algorithms',
    lang: 'C',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/Recursion%20.c',
  },
  // Lab Exercises
  {
    repo: 'DSA',
    file: 'Lab_qn1.c++',
    title: 'Lab Problem 1',
    topic: 'Labs',
    lang: 'C++',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/Lab_qn1.c%2B%2B',
  },
  {
    repo: 'DSA',
    file: 'Lab_qn2.c++',
    title: 'Lab Problem 2',
    topic: 'Labs',
    lang: 'C++',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/Lab_qn2.c%2B%2B',
  },
  {
    repo: 'DSA',
    file: 'Lab_qn3.c++',
    title: 'Lab Problem 3',
    topic: 'Labs',
    lang: 'C++',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/Lab_qn3.c%2B%2B',
  },
  {
    repo: 'DSA',
    file: 'Lab_qn4.c++',
    title: 'Lab Problem 4',
    topic: 'Labs',
    lang: 'C++',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/Lab_qn4.c%2B%2B',
  },
  {
    repo: 'DSA',
    file: 'Lab_qn5.c++',
    title: 'Lab Problem 5',
    topic: 'Labs',
    lang: 'C++',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/Lab_qn5.c%2B%2B',
  },
  {
    repo: 'DSA',
    file: 'Lab_qn6.c++',
    title: 'Lab Problem 6',
    topic: 'Labs',
    lang: 'C++',
    url: 'https://github.com/rianfrankklin/DSA/blob/main/Lab_qn6.c%2B%2B',
  },
];

const TOPICS = ['All', 'LeetCode', 'Linear', 'Trees', 'Graphs', 'Algorithms', 'Labs'];

export function PracticeArchive() {
  const [topic, setTopic] = useState('All');

  const filtered = useMemo(() => {
    if (topic === 'All') return PRACTICE_ITEMS;
    return PRACTICE_ITEMS.filter((item) => item.topic === topic);
  }, [topic]);

  return (
    <div className="practice-wrap reveal" id="practice">
      <div className="practice-header">
        <div>
          <div className="mono" style={{ color: 'var(--accent)', marginBottom: 8 }}>
            GitHub Repository Log
          </div>
          <h3 className="practice-title">
            DSA &amp; <span className="serif-italic">LeetCode Archive</span>
          </h3>
          <p className="practice-sub">
            24 source files indexed directly from{' '}
            <a
              href="https://github.com/rianfrankklin/DSA"
              target="_blank"
              rel="noopener noreferrer"
              className="practice-inline-link"
            >
              rianfrankklin/DSA
            </a>{' '}
            (22 C/C++ implementations) and{' '}
            <a
              href="https://github.com/rianfrankklin/Leetcode"
              target="_blank"
              rel="noopener noreferrer"
              className="practice-inline-link"
            >
              rianfrankklin/Leetcode
            </a>{' '}
            (2 solutions).
          </p>
        </div>

        <div className="practice-repo-links">
          <a
            href="https://github.com/rianfrankklin/DSA"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            <Github size={14} /> DSA Repo
          </a>
          <a
            href="https://github.com/rianfrankklin/Leetcode"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            <Code2 size={14} /> Leetcode Repo
          </a>
        </div>
      </div>

      <div className="filter-tabs" role="tablist" aria-label="Filter coding practice by topic" style={{ marginBottom: 18 }}>
        {TOPICS.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={topic === t}
            className={`filter-tab ${topic === t ? 'active' : ''}`}
            onClick={() => setTopic(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="practice-grid">
        {filtered.map((item) => (
          <a
            key={`${item.repo}-${item.file}`}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="practice-item"
          >
            <div className="practice-item-top mono">
              <span>{item.repo} · {item.topic}</span>
              <span>{item.lang}</span>
            </div>
            <div className="practice-item-title">{item.title}</div>
            <div className="practice-item-foot mono">
              <span>{item.file}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
