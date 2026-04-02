'use client';

import { useState } from 'react';

interface EmbedCodeProps {
  quizId: string;
}

export default function EmbedCode({ quizId }: EmbedCodeProps) {
  const [copied, setCopied] = useState(false);

  const embedCode = `<iframe
  src="${typeof window !== 'undefined' ? window.location.origin : ''}/embed/${quizId}/"
  width="100%"
  height="600"
  frameborder="0"
  allowfullscreen
></iframe>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="bg-gray-50 rounded-xl p-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">Embed Code</span>
        <button
          onClick={handleCopy}
          className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="bg-gray-100 p-3 rounded-lg text-xs text-gray-600 overflow-x-auto">
        {embedCode}
      </pre>
    </div>
  );
}