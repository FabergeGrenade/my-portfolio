export default function ProjectPage({ params }) {
  // In the future, you'd fetch project details based on params.slug
  // For now, we'll just display the slug
  
  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">Project: {params.slug}</h1>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-3">Overview</h2>
          <p className="text-lg text-gray-700">
            [Project description and goals]
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">My Role</h2>
          <p className="text-lg text-gray-700">
            [What you did on this project]
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">Outcome</h2>
          <p className="text-lg text-gray-700">
            [Results and impact]
          </p>
        </section>
      </div>
    </main>
  )
}