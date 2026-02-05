export default function UXStrategy() {
  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">UX Strategy</h1>
      
      <div className="space-y-6">
        <section>
          <p className="text-xl text-gray-700 mb-4">
            [Your brief introduction to your view on UX strategy - 2-3 paragraphs 
            explaining your philosophy, approach, and what makes your perspective unique]
          </p>
          <p className="text-xl text-gray-700">
            [Continue with key points about how you approach UX strategy, 
            the value it brings, etc.]
          </p>
        </section>

        <section className="bg-gray-50 border border-gray-200 rounded-lg p-8 mt-8">
          <h2 className="text-2xl font-semibold mb-4">Download My Free Ebook</h2>
          <p className="text-lg text-gray-700 mb-6">
            Want to dive deeper? Download my comprehensive guide on UX strategy 
            where I share frameworks, case studies, and actionable insights.
          </p>
          
          <a 
            href="/ebooks/ux-strategy-guide.pdf" 
            download
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Download Ebook (PDF)
          </a>
          
          <p className="text-sm text-gray-500 mt-4">
            Free download • No email required • 45 pages
          </p>
        </section>
      </div>
    </main>
  )
}