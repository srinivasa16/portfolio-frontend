import { Mail, Github, Linkedin } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-8">Contact</h2>

      <div className="flex flex-wrap gap-6 text-lg">
        <a
          href="mailto:reddysrinivasa0780@gmail.com"
          className="flex items-center gap-2 text-slate-300 hover:text-white"
        >
          <Mail size={20} /> Email
        </a>

        <a
          href="https://github.com/srinivasa16"
          target="_blank"
          className="flex items-center gap-2 text-slate-300 hover:text-white"
        >
          <Github size={20} /> GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/srinivasareddythumma0780"
          target="_blank"
          className="flex items-center gap-2 text-slate-300 hover:text-white"
        >
          <Linkedin size={20} /> LinkedIn
        </a>
      </div>
    </section>
  )
}
