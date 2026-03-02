export default function Hero() {
  return (
    // <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
    <section className="pt-32 pb-20 flex flex-col justify-center items-center text-center px-6">
      <h1 className="text-5xl md:text-6xl font-bold">
        Srinivasa Reddy
      </h1>
      <p className="mt-4 text-slate-400 text-lg">
        Full Stack Developer • Web Developer • Odoo Learner
      </p>
      {
        <a href="/THUMMA_SRINIVASA_REDDY_RESUME.pdf" download>
          <button className="mt-8 px-6 py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 transition">Download Resume</button>
          </a>
}
    </section>
  )
}
/* <a
        href="Resume\THUMMA_SRINIVASA_REDDY.pdf"
        className="mt-8 px-6 py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 transition"
      > */