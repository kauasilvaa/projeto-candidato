import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-900 text-white">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-10 py-6">
        <h1 className="text-green-400 font-bold text-xl">Seleciona+</h1>

        <div className="flex gap-6 text-gray-400">
          <span>Sobre</span>
          <span>Como funciona</span>
          <span>Contato</span>
        </div>

        <button className="border border-slate-600 px-4 py-1 rounded-lg">
          Entrar
        </button>
      </div>

      {/* HOME */}
      {page === "home" && (
        <div className="px-20 py-20 flex justify-between items-center">

          <div>
            <h1 className="text-5xl font-bold leading-tight">
              Primeiro a <span className="text-green-400">habilidade</span>,
              <br /> depois a pessoa.
            </h1>

            <p className="text-gray-400 mt-4 max-w-md">
              Plataforma de contratação anônima baseada em mérito.
            </p>

            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setPage("candidato")}
                className="bg-green-500 px-6 py-3 rounded-lg text-black font-bold"
              >
                Sou Candidato
              </button>

              <button
                onClick={() => setPage("empresa")}
                className="bg-slate-700 px-6 py-3 rounded-lg"
              >
                Sou Empresa
              </button>
            </div>
          </div>

          <div className="w-72 h-72 rounded-full border border-slate-700 flex items-center justify-center">
            <div className="w-20 h-20 bg-green-500 rounded-full"></div>
          </div>

        </div>
      )}

      {/* CANDIDATO */}
      {page === "candidato" && (
        <div className="flex justify-center mt-10">

          <div className="bg-slate-800 p-8 rounded-2xl w-[600px]">

            <button onClick={() => setPage("home")} className="text-green-400 mb-4">
              ← Voltar
            </button>

            <h2 className="text-xl font-bold mb-4">Criar Perfil Anônimo</h2>

            <div className="grid grid-cols-2 gap-4">

              <input placeholder="Nome (oculto)" className="p-3 bg-slate-900 rounded-lg" />
              <input placeholder="Área" className="p-3 bg-slate-900 rounded-lg" />

              <textarea placeholder="Habilidades" className="col-span-2 p-3 bg-slate-900 rounded-lg" />
              <textarea placeholder="Experiência" className="col-span-2 p-3 bg-slate-900 rounded-lg" />

              <input placeholder="Portfólio" className="col-span-2 p-3 bg-slate-900 rounded-lg" />

            </div>

            <button className="mt-6 w-full bg-green-500 py-3 rounded-lg text-black font-bold">
              Salvar
            </button>

          </div>

        </div>
      )}

      {/* EMPRESA */}
      {page === "empresa" && (
        <div className="px-20 mt-10">

          <button onClick={() => setPage("home")} className="text-green-400 mb-6">
            ← Voltar
          </button>

          <h2 className="text-2xl mb-6">Candidatos</h2>

          <div className="space-y-4">

            {[1,2,3].map((c, i) => (
              <div key={i} className="bg-slate-800 p-4 rounded-lg flex justify-between">

                <div>
                  <h3 className="font-bold">CAND-{i+1}</h3>
                  <p className="text-gray-400">Front-end</p>
                  <p className="text-gray-500 text-sm">HTML, CSS, JS</p>
                </div>

                <button className="bg-green-500 px-4 py-2 rounded-lg text-black">
                  Contratar
                </button>

              </div>
            ))}

          </div>

        </div>
      )}

    </div>
  );
}