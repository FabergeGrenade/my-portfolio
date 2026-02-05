import Link from 'next/link'

export default function Articles() {
  // List of your articles
  // You can link to external sites (Medium, etc.) or internal article pages
  const articles = [
    {
      title: 'The Importance of User Research in UX Design',
      date: 'January 15, 2024',
      description: 'Why user research should be the foundation of every design decision.',
      link: 'https://medium.com/@yourname/article-1', // External link
      external: true
    },
    {
      title: 'Building Effective Design Systems',
      date: 'December 10, 2023',
      description: 'A guide to creating design systems that scale with your product.',
      link: 'https://medium.com/@yourname/article-2',
      external: true
    },
    {
      title: 'UX Strategy: Aligning Business Goals with User Needs',
      date: 'November 5, 2023',
      description: 'How to create a UX strategy that drives both user satisfaction and business value.',
      link: 'https://medium.com/@yourname/article-3',
      external: true
    }
  ]

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Articles</h1>
      
      <p className="text-lg text-gray-700 mb-8">
        Thoughts on UX design, strategy, and the craft of creating meaningful user experiences.
      </p>

      <div className="space-y-6">
        {articles.map((article, index) => (
          <article key={index} className="border-b border-gray-200 pb-6">
            <div className="flex justify-between items-start mb-2">
              <h2 className="text-2xl font-semibold">
                {article.external ? (
                  <a 
                    href={article.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-blue-600 transition-colors"
                  >
                    {article.title} ↗
                  </a>
                ) : (
                  <Link href={article.link} className="hover:text-blue-600 transition-colors">
                    {article.title}
                  </Link>
                )}
              </h2>
            </div>
            <p className="text-sm text-gray-500 mb-3">{article.date}</p>
            <p className="text-gray-700">{article.description}</p>
          </article>
        ))}
      </div>
    </main>
  )
}