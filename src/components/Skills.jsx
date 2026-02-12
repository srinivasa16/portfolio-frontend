export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-10">Skills</h2>

      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[
          "HTML",
          "CSS",
          "JavaScript",
          "Python",
          "React",
          "PostgreSQL",
          "SQL",
          "Odoo",
          "Cloud Computing"
        ].map((skill) => (
          <li
            key={skill}
            className="bg-slate-900 text-center py-3 rounded-lg font-semibold hover:bg-blue-600 transition duration-300"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}





// import { useEffect, useState } from "react"

// export default function Skills() {
//   const [skills, setSkills] = useState([])

//   useEffect(() => {
//     fetch("http://localhost:8000/skills")
//       .then(res => res.json())
//       .then(data => setSkills(data))
//   }, [])

//   return (
//     <section className="max-w-6xl mx-auto px-6 py-20">
//       <h2 className="text-3xl font-bold mb-8">Skills</h2>

//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         {skills.map(skill => (
//           <div
//             key={skill}
//             className="bg-slate-800 p-4 rounded-lg text-center font-semibold"
//           >
//             {skill}
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// }
