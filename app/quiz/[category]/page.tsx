import { Metadata } from 'next';
import { categories, getCategoryBySlug, getRelatedCategories } from '@/lib/quiz-data';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  
  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: `${category.name} Quiz Generator | AI-Powered Quizzes`,
    description: category.metaDescription,
    keywords: [category.name.toLowerCase(), 'quiz', 'trivia', 'AI quiz', 'quiz generator'],
    openGraph: {
      title: `${category.name} Quiz Generator | AI-Powered Quizzes`,
      description: category.metaDescription,
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  
  if (!category) {
    notFound();
  }

  const relatedCategories = getRelatedCategories(categorySlug);

  // JSON-LD structured data
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: `${category.name} Quiz Generator`,
    description: category.description,
    about: category.name,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <main className="min-h-screen bg-white">
        {/* Header */}
        <header className="border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <Link href="/" className="text-2xl font-bold text-gray-900">
              AI Quiz Generator
            </Link>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Category Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {category.name} Quiz Generator
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {category.description}
            </p>
          </div>

          {/* Suggested Prompts */}
          <div className="bg-gray-50 rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
              Try These {category.name} Quiz Topics
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {category.suggestedPrompts.map((prompt, index) => (
                <Link
                  key={index}
                  href={`/?topic=${encodeURIComponent(prompt)}`}
                  className="block p-4 bg-white rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all duration-200"
                >
                  <span className="text-indigo-600 font-medium">{prompt}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mb-16">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Create Your Own {category.name} Quiz
            </h2>
            <p className="text-gray-600 mb-6">
              Enter any {category.name.toLowerCase()} topic and our AI will generate a custom quiz for you.
            </p>
            <Link
              href="/"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-violet-700 transition-all duration-200"
            >
              Generate Custom Quiz
            </Link>
          </div>

          {/* Related Categories */}
          <div className="border-t border-gray-100 pt-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
              Related Categories
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {relatedCategories.map((related) => (
                <Link
                  key={related.slug}
                  href={`/quiz/${related.slug}/`}
                  className="block p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-indigo-300 hover:bg-white hover:shadow-md transition-all duration-200 text-center"
                >
                  <span className="font-medium text-gray-900">{related.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-center">
              <p className="text-gray-500">
                &copy; {new Date().getFullYear()} AI Quiz Generator
              </p>
              <div className="flex gap-6">
                <Link href="/" className="text-gray-500 hover:text-gray-900 transition-colors">
                  Home
                </Link>
                <Link href="/dashboard/" className="text-gray-500 hover:text-gray-900 transition-colors">
                  Dashboard
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}