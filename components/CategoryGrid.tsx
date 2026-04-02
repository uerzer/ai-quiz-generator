'use client';

import Link from 'next/link';
import { categories } from '@/lib/quiz-data';

const categoryIcons: Record<string, string> = {
  marketing: '📢',
  fitness: '💪',
  cooking: '👨‍🍳',
  history: '📜',
  science: '🔬',
  geography: '🌍',
  movies: '🎬',
  music: '🎵',
  coding: '💻',
  psychology: '🧠',
  entrepreneurship: '🚀',
  health: '❤️',
  finance: '💰',
  sports: '⚽',
  literature: '📚',
  art: '🎨',
  technology: '⚡',
  nature: '🌿',
  travel: '✈️',
  fashion: '👗',
  gaming: '🎮',
  photography: '📷',
  parenting: '👨‍👩‍👧‍👦',
  pets: '🐾',
  relationships: '💕',
  career: '💼',
  productivity: '⏱️',
  nutrition: '🥗',
  meditation: '🧘',
  languages: '🗣️',
};

export default function CategoryGrid() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Quiz Categories
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from 30+ categories or create your own custom quiz
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/quiz/${category.slug}/`}
              className="group bg-white rounded-xl p-6 text-center border border-gray-100 hover:border-indigo-300 hover:shadow-md transition-all duration-200"
            >
              <div className="text-3xl mb-3">{categoryIcons[category.slug] || '🎯'}</div>
              <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}