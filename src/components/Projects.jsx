export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-10">Projects</h2>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Project 1 */}
        <div className="bg-slate-900 p-6 rounded-xl hover:scale-105 transition duration-300">
          <h3 className="text-xl font-semibold">
            Smart Control Of Traffic Light Using AI
          </h3>

          <p className="text-slate-400 mt-3">
            AI-based traffic management system using Python, OpenCV,
            and Machine Learning for real-time signal optimization.
          </p>

          <a
            href="https://github.com/srinivasa16/Smart_Control_Of_Traffic_Light"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-blue-500 font-semibold hover:underline"
          >
            View on GitHub →
          </a>
        </div>

        {/* Project 2 */}
        <div className="bg-slate-900 p-6 rounded-xl hover:scale-105 transition duration-300">
          <h3 className="text-xl font-semibold">
            Pharmacy Management System Using Odoo
          </h3>

          <p className="text-slate-400 mt-3">
            Custom Odoo module for pharmacy billing, inventory management,
            batch tracking, and expiry date handling.
          </p>

          <a
            href="https://github.com/srinivasa16/Pharmacy_Store"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-blue-500 font-semibold hover:underline"
          >
            View on GitHub →
          </a>
        </div>

        {/* Project 3 */}
        <div className="bg-slate-900 p-6 rounded-xl hover:scale-105 transition duration-300">
          <h3 className="text-xl font-semibold">
            Face Attendance System Using Python
          </h3>

          <p className="text-slate-400 mt-3">
            AI-based face recognition system for attendance tracking using Python,
            OpenCV, Numpy, Pandas, CSV, Pickle, and Machine Learning.
          </p>

          <a
            href="https://github.com/srinivasa16/Face_Attendance_Project"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-blue-500 font-semibold hover:underline"
          >
            View on GitHub →
          </a>
        </div>

      </div>
    </section>
  )
}






// import { useEffect, useState } from "react"

// export default function Projects() {
//   const [projects, setProjects] = useState([])

//   useEffect(() => {
//     fetch("http://localhost:8000/projects")
//       .then(res => res.json())
//       .then(data => setProjects(data))
//   }, [])

//   return (
//     <section className="max-w-6xl mx-auto px-6 py-20">
//       <h2 className="text-3xl font-bold mb-8">Projects</h2>

//       <div className="grid md:grid-cols-3 gap-6">
//         {projects.map(p => (
//           <div key={p.title} className="bg-slate-900 p-6 rounded-xl hover:scale-105 transition">
//             <h3 className="text-xl font-semibold">{p.title}</h3>
//             <p className="text-slate-400 mt-3">{p.description}</p>

//             <a
//               href={p.github}
//               target="_blank"
//               className="inline-block mt-4 text-blue-500 font-semibold"
//             >
//               View on GitHub →
//             </a>
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// }
