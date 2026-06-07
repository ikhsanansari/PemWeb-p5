//File utama tempat komponen digabungkan (Composition)

import Navbar from './components/Navbar';
import ProjectCard from './components/ProjectCard';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-8 py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-12">
          Daftar Implementasi Model
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProjectCard
            title="Abstractive Summarization"
            description="Analisis performa komparasi arsitektur IndoBART dan BART untuk peringkasan pada data teks ber-noise."
            image="https://placehold.co/600x400/0f172a/ffffff?text=Transformer+Models"
          />
          
          <ProjectCard
            title="Road Damage Detection"
            description="Evaluasi tingkat generalisasi deteksi objek berbasis dataset global terhadap kondisi lokal."
            image="https://placehold.co/600x400/e11d48/ffffff?text=Vision+Detection"
          />
          
          <ProjectCard
            title="Ripeness Classification"
            description="Implementasi metode transfer learning arsitektur mobile untuk sistem klasifikasi citra."
            image="https://placehold.co/600x400/059669/ffffff?text=Mobile+Architecture"
          />
        </div>
      </main>
    </div>
  );
}

export default App;