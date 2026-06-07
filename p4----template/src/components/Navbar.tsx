// TUJUAN 2: SINTAKS JSX (JavaScript XML)
  // Perhatikan bahwa kita me-return tag HTML (<nav>, <h1>, <ul>) 
  // langsung di dalam fungsi JavaScript. Ini adalah JSX.
  // Selain itu, kita menggunakan 'className' (bukan 'class' seperti di HTML murni)
  // karena 'class' adalah reserved keyword di JavaScript.

function Navbar() {
  return (
    <nav className="bg-slate-900 text-white py-4 shadow-md">
      <div className="max-w-6xl mx-auto px-8 flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-tight">Research Demo UI</h1>
        <ul className="flex gap-8 list-none m-0 p-0">
          <li><a href="#home" className="text-slate-300 hover:text-sky-400 font-medium transition-colors duration-200">Beranda</a></li>
          <li><a href="#models" className="text-slate-300 hover:text-sky-400 font-medium transition-colors duration-200">Implementasi</a></li>
          <li><a href="#contact" className="text-slate-300 hover:text-sky-400 font-medium transition-colors duration-200">Kontak</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;