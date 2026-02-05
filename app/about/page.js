export default function About() {
  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">About Me</h1>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-3">Who I Am</h2>
          <p className="text-lg text-gray-700">
            [Write a brief introduction about yourself - your background, 
            what drives you, your design philosophy]
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">My Experience</h2>
          <p className="text-lg text-gray-700">
            [Highlight your key experience, skills, and areas of expertise]
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">Skills</h2>
          <ul className="list-disc list-inside text-lg text-gray-700 space-y-2">
            <li>UX/UI Design</li>
            <li>User Research</li>
            <li>Prototyping</li>
            <li>Design Systems</li>
            <li>[Add your specific skills]</li>
          </ul>
        </section>
      </div>
    </main>
  )
}