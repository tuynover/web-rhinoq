'use client';

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  showCopy?: boolean;
}

export function CodeBlock({
  code,
  language = 'typescript',
  filename,
  showCopy = true,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper function to format TypeScript code into VS Code Dark+ syntax colors
  const renderVSCodeCode = (rawCode: string) => {
    const lines = rawCode.split('\n');

    return lines.map((line, lineIdx) => {
      // Check if line is a comment
      if (line.trim().startsWith('//') || line.trim().startsWith('#')) {
        return (
          <div key={lineIdx} className="text-[#6a9955] italic whitespace-pre-wrap break-words">
            {line}
          </div>
        );
      }

      // Tokenize line words for VS Code highlighting
      const tokens = line.split(/(\s+|[{}()\[\];,:=.`"'])/);

      return (
        <div key={lineIdx} className="min-h-[1.4rem] whitespace-pre-wrap break-words">
          {tokens.map((token, tokenIdx) => {
            if (!token) return null;

            // Keywords
            if (
              [
                'import',
                'export',
                'from',
                'const',
                'let',
                'var',
                'async',
                'await',
                'new',
                'return',
                'function',
                'type',
                'interface',
                'default',
                'class',
                'if',
                'else',
                'for',
                'of',
                'in',
              ].includes(token)
            ) {
              return (
                <span key={tokenIdx} className="text-[#c586c0] font-semibold">
                  {token}
                </span>
              );
            }

            // Types & Classes
            if (
              [
                'Queue',
                'Worker',
                'FlowProducer',
                'QueueEvents',
                'Promise',
                'Date',
                'Redis',
                'String',
                'Number',
                'Boolean',
                'Array',
              ].includes(token)
            ) {
              return (
                <span key={tokenIdx} className="text-[#4ec9b0] font-semibold">
                  {token}
                </span>
              );
            }

            // Strings (single, double, or backticks)
            if (
              (token.startsWith("'") && token.endsWith("'")) ||
              (token.startsWith('"') && token.endsWith('"')) ||
              token.startsWith('`') ||
              token.endsWith('`')
            ) {
              return (
                <span key={tokenIdx} className="text-[#ce9178]">
                  {token}
                </span>
              );
            }

            // Numbers
            if (/^\d+$/.test(token)) {
              return (
                <span key={tokenIdx} className="text-[#b5cea8]">
                  {token}
                </span>
              );
            }

            // Common method calls
            if (
              [
                'add',
                'pause',
                'resume',
                'updateProgress',
                'getJob',
                'log',
                'getState',
                'on',
                'listen',
              ].includes(token)
            ) {
              return (
                <span key={tokenIdx} className="text-[#dcdcaa]">
                  {token}
                </span>
              );
            }

            // Variable names & object keys
            if (/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(token)) {
              return (
                <span key={tokenIdx} className="text-[#9cdcfe]">
                  {token}
                </span>
              );
            }

            // Default operators & punctuation
            return (
              <span key={tokenIdx} className="text-[#d4d4d4]">
                {token}
              </span>
            );
          })}
        </div>
      );
    });
  };

  return (
    <div className="rounded-xl bg-[#1e1e1e] border border-slate-800 overflow-hidden font-mono text-xs sm:text-sm shadow-2xl w-full">
      {/* Header bar */}
      <div className="px-4 py-2 bg-[#252526] border-b border-[#333333] flex items-center justify-between">
        <span className="text-[#cccccc] text-xs font-mono flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#007acc]" />
          {filename || language}
        </span>
        {showCopy && (
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#333333] hover:bg-[#444444] text-xs text-[#cccccc] hover:text-white transition-colors"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        )}
      </div>

      {/* Code Area displaying in FULL without scrollbars, cleanly auto-wrapping long lines */}
      <div className="p-3.5 sm:p-4 bg-[#1e1e1e] text-[#d4d4d4] leading-relaxed w-full">
        <pre className="font-mono whitespace-pre-wrap break-words">{renderVSCodeCode(code)}</pre>
      </div>
    </div>
  );
}
