import Link from 'next/link'

export default function Work() {
  // This is where you'll list your projects
  // Later, this could come from a database or CMS
  const projects = [
    {
      slug: 'project-one',
      title: 'Project One',
      description: 'A brief description of this project',
      image: '/placeholder.jpg' // We'll add images later
    },
    {
      slug: 'project-two',
      title: 'Project Two',
      description: 'A brief description of this project',
      image: '/placeholder.jpg'
    },
    {
      slug: 'project-three',
      title: 'Project Three',
      description: 'A brief description of this project',
      image: '/placeholder.jpg'
    }
  ]

  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">My Work</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Link 
            href={`/work/${project.slug}`} 
            key={project.slug}
            className="border rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-3">{project.title}</h2>
            <p className="text-gray-700">{project.description}</p>
          </Link>
        ))}
      </div>
    </main>
  )
}