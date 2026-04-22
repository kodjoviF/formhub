import Image from "next/image";
import { ModeToggle } from "@/components/Toggle";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#0F172A] text-[#111827] dark:text-[#F1F5F9] transition-colors">

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Crée ton CV professionnel en quelques minutes
        </h1>

        <p className="mt-4 max-w-xl mx-auto text-gray-500 dark:text-gray-400">
          Choisis un modèle, remplis tes informations et télécharge ton CV prêt à l’emploi.
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          
          <Link
            href="/editor"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition shadow-sm"
          >
            Créer mon CV
          </Link>

          <button className="border border-gray-300 dark:border-gray-600 px-6 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            Voir les modèles
          </button>

        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">

        {/* CARD 1 */}
        <div className="bg-white dark:bg-[#1E293B] border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm hover:shadow-md transition">
          <h3 className="font-semibold text-lg">Templates modernes</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Des designs professionnels adaptés au marché.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="bg-white dark:bg-[#1E293B] border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm hover:shadow-md transition">
          <h3 className="font-semibold text-lg">Édition rapide</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Remplis ton CV en quelques minutes seulement.
          </p>
        </div>

        {/* CARD 3 */}
        <div className="bg-white dark:bg-[#1E293B] border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm hover:shadow-md transition">
          <h3 className="font-semibold text-lg">Export PDF</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Télécharge ton CV prêt à être envoyé.
          </p>
        </div>

      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        
        <h2 className="text-2xl font-semibold">
          Prêt à créer ton CV ?
        </h2>

        <Link
          href="/editor"
          className="inline-block mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition shadow-sm"
        >
          Commencer maintenant
        </Link>

      </section>
    
   
    </main>
  );
}
