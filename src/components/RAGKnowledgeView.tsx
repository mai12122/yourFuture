import React, { useState } from 'react';
import { Database, Search, FileText, Tag, ExternalLink, Filter } from 'lucide-react';
import { RAG_KNOWLEDGE_BASE } from '../data/ragData';
import { RAGDocument } from '../types';

export const RAGKnowledgeView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDoc, setSelectedDoc] = useState<RAGDocument | null>(RAG_KNOWLEDGE_BASE[0]);

  const filteredDocs = RAG_KNOWLEDGE_BASE.filter(doc => {
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="rag-view-container" className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 mb-1 text-xs font-semibold uppercase tracking-wider">
              <Database className="w-4 h-4 text-indigo-400" />
              <span>Grounded Knowledge Base (RAG Corpus)</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              Indexed Course Catalogs, O*NET Data & Study Materials
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
              Retrieval-Augmented Generation (RAG) ensures AI recommendations cite real academic requirements, verified labor statistics, and vetted textbooks.
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            id="rag-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search indexing tags, courses, O*NET codes..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 placeholder-slate-500"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto text-xs">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-lg font-medium whitespace-nowrap transition-colors ${
              selectedCategory === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
            }`}
          >
            All ({RAG_KNOWLEDGE_BASE.length})
          </button>
          <button
            onClick={() => setSelectedCategory('course_catalog')}
            className={`px-3 py-1 rounded-lg font-medium whitespace-nowrap transition-colors ${
              selectedCategory === 'course_catalog' ? 'bg-indigo-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
            }`}
          >
            Course Catalogs
          </button>
          <button
            onClick={() => setSelectedCategory('job_market')}
            className={`px-3 py-1 rounded-lg font-medium whitespace-nowrap transition-colors ${
              selectedCategory === 'job_market' ? 'bg-indigo-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
            }`}
          >
            O*NET Labor Data
          </button>
          <button
            onClick={() => setSelectedCategory('study_material')}
            className={`px-3 py-1 rounded-lg font-medium whitespace-nowrap transition-colors ${
              selectedCategory === 'study_material' ? 'bg-indigo-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
            }`}
          >
            Study Guides
          </button>
        </div>
      </div>

      {/* RAG Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Document List */}
        <div className="lg:col-span-1 space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              onClick={() => setSelectedDoc(doc)}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                selectedDoc?.id === doc.id
                  ? 'bg-indigo-950/60 border-indigo-500 ring-1 ring-indigo-500'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-800">
                  {doc.category.replace('_', ' ')}
                </span>
                <span className="text-[10px] text-slate-400">{doc.pathway}</span>
              </div>
              <h4 className="font-bold text-xs text-white line-clamp-1">{doc.title}</h4>
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{doc.content}</p>
            </div>
          ))}

          {filteredDocs.length === 0 && (
            <div className="p-8 text-center text-slate-500 text-xs bg-slate-900 border border-slate-800 rounded-xl">
              No matching knowledge base documents found.
            </div>
          )}
        </div>

        {/* Selected Document Inspector */}
        {selectedDoc && (
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950 px-2.5 py-0.5 rounded-full border border-indigo-800">
                {selectedDoc.category.replace('_', ' ')} • {selectedDoc.pathway}
              </span>
              <h2 className="text-lg font-bold text-white mt-2">{selectedDoc.title}</h2>
              <p className="text-xs text-slate-400 mt-1">Source: {selectedDoc.source}</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Indexed Document Contents:</h4>
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-xs sm:text-sm text-slate-200 leading-relaxed font-mono whitespace-pre-wrap">
                {selectedDoc.content}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-indigo-400" /> Vector Index Tags:
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedDoc.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="bg-indigo-950/80 border border-indigo-800 text-indigo-300 px-2.5 py-0.5 rounded text-xs font-medium">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
