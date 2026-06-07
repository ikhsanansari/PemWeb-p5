// TUJUAN 4: KOMUNIKASI DATA (PROPS) - Tahap Menerima (Child)
// Kita mendefinisikan interface untuk menentukan struktur data 
// apa saja yang BOLEH diterima oleh komponen ini dari luar (Parent).
/*interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
}*/

// TUJUAN 3: KOMPONEN FUNGSIONAL MODULAR & REUSABLE
// Fungsi ProjectCard ini adalah blok UI independen. Kita mendesainnya satu kali, 
// agar nanti bisa dipanggil berulang kali untuk menampilkan data yang berbeda.
// Di dalam kurung parameter, komponen ini "menangkap" data Props (title, description, image).


interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
}

function ProjectCard({ title, description, image }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200 hover:-translate-y-1">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-56 object-cover border-b border-slate-200" 
      />
      <div className="p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-3">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-6">{description}</p>
        <button className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200">
          Uji Model
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;