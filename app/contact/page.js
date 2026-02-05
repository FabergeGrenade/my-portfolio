export default function Contact() {
  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">Get In Touch</h1>
      
      <p className="text-xl text-gray-700 mb-8">
        I'd love to hear from you! Whether you have a project in mind, 
        want to collaborate, or just want to say hello.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Information */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
          
          <div>
            <h3 className="font-semibold text-lg mb-2">Email</h3>
            <a 
              href="mailto:your.email@example.com" 
              className="text-blue-600 hover:underline"
            >
              your.email@example.com
            </a>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-2">LinkedIn</h3>
            <a 
              href="https://linkedin.com/in/yourprofile" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              linkedin.com/in/yourprofile ↗
            </a>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-2">Location</h3>
            <p className="text-gray-700">[Your City, Country]</p>
          </div>
        </section>

        {/* Optional: Simple Contact Form */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Send a Message</h2>
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <input 
                type="text" 
                id="name" 
                name="name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input 
                type="email" 
                id="email" 
                name="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Message
              </label>
              <textarea 
                id="message" 
                name="message"
                rows="5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Send Message
            </button>

            <p className="text-sm text-gray-500 text-center">
              Note: This form doesn't work yet - we'll set it up later!
            </p>
          </form>
        </section>
      </div>
    </main>
  )
}