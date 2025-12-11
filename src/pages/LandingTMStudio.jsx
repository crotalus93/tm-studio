import React, { useState, useEffect, useRef } from "react";
import { Menu } from "lucide-react";

export default function LandingTMStudio() {
  return <LandingTMStudioComponent />;
}

function LandingTMStudioComponent() {
  const [open, setOpen] = useState(false); // mobile menu
  const [modalOpen, setModalOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null); // número/id do projeto
  const [slideIndex, setSlideIndex] = useState(0);

  // refs para foco no modal
  const closeBtnRef = useRef(null);

  // Dataset de imagens — atualize caminhos conforme seu public/
  const projetos = {
    1: [
      "/Projetos/ProjetoBA/img1.png",
      "/Projetos/ProjetoBA/img2.png",
      "/Projetos/ProjetoBA/img3.png",
      "/Projetos/ProjetoBA/img4.png",
    ],
    2: [
      "/Projetos/ProjetoCO/img1.png",
      "/Projetos/ProjetoCO/img2.png",
      "/Projetos/ProjetoCO/img3.png",
      "/Projetos/ProjetoCO/img4.png",
      "/Projetos/ProjetoCO/img5.png",
      "/Projetos/ProjetoCO/img6.png",
      "/Projetos/ProjetoCO/img7.png",
    ],
    3: [
      "/Projetos/ProjetoRB/img1.png",
      "/Projetos/ProjetoRB/img1.png",
      "/Projetos/ProjetoRB/img2.png",
      "/Projetos/ProjetoRB/img3.png",
      "/Projetos/ProjetoRB/img4.png",
      "/Projetos/ProjetoRB/img5.png",
      "/Projetos/ProjetoRB/img6.png",
      "/Projetos/ProjetoRB/img7.png",
    ],
    4: [
      "/Projetos/ProjetoRC/img1.png",
      "/Projetos/ProjetoRC/img2.png",
      "/Projetos/ProjetoRC/img3.png",
      "/Projetos/ProjetoRC/img4.png",
    ],
  };

  // keyboard handler para modal (Esc fecha; ← e → navegam)
  useEffect(() => {
    function onKey(e) {
      if (!modalOpen) return;
      if (e.key === "Escape") setModalOpen(false);
      if (e.key === "ArrowRight") {
        setSlideIndex((s) => (s + 1) % (projetos[activeProject]?.length || 1));
      }
      if (e.key === "ArrowLeft") {
        setSlideIndex((s) => (s - 1 + (projetos[activeProject]?.length || 1)) % (projetos[activeProject]?.length || 1));
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen, activeProject, projetos]);

  // quando abrir modal, resetar índice e mover foco para botão fechar
  useEffect(() => {
    if (modalOpen) {
      setSlideIndex(0);
      setTimeout(() => closeBtnRef.current?.focus(), 50);
    }
  }, [modalOpen]);

  // abrir modal de um projeto
  function openProjectModal(id) {
    setActiveProject(id);
    setModalOpen(true);
  }

  // funções do carrossel
  function nextSlide() {
    const len = projetos[activeProject]?.length || 1;
    setSlideIndex((s) => (s + 1) % len);
  }
  function prevSlide() {
    const len = projetos[activeProject]?.length || 1;
    setSlideIndex((s) => (s - 1 + len) % len);
  }

  return (
    <div className="min-h-screen w-full bg-pastel-yellow text-pastel-green font-sans scroll-smooth">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full px-4 py-3 bg-pastel-yellow/80 backdrop-blur-md shadow-sm flex items-center justify-between z-20">
        <h1 className="flex items-baseline space-x-3" style={{ fontFamily: "Alex Brush, cursive" }}>
          <span className="text-3xl md:text-5xl text-[#B4D8B3]">TM Studio</span>
          <span className="text-sm md:text-lg font-sans text-gray-800">de Arquitetura</span>
        </h1>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Abrir menu">
          <Menu size={26} />
        </button>

        <div className="hidden md:flex space-x-6">
          <a href="#projetos" className="hover:text-gray-500">Projetos</a>
          <a href="#sobre" className="hover:text-gray-500">Quem Somos</a>
          <a href="#contato" className="hover:text-gray-500">Contato</a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-500">Instagram</a>
        </div>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-pastel-yellow shadow-md flex flex-col p-4 space-y-4 z-10">
          <a href="#projetos" className="hover:text-gray-500">Projetos</a>
          <a href="#sobre" className="hover:text-gray-500">Quem Somos</a>
          <a href="#contato" className="hover:text-gray-500">Contato</a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-500">Instagram</a>
        </div>
      )}

      {/* HERO */}
      <section id="inicio" className="pt-24 pb-12 text-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-3 text-[#B4D8B3]">Projetos únicos para pessoas únicas</h2>
        <p className="text-pastel-green/80 text-lg">Arquitetura que inspira, acolhe e transforma.</p>
      </section>

      {/* Projetos */}
      <section id="projetos" className="py-12 px-6 bg-pastel-yellow">
        <h3 className="text-2xl font-semibold mb-6 text-center text-[#B4D8B3]">Projetos Recentes</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-white/30 shadow rounded-xl overflow-hidden border border-[#E3DFC8] cursor-pointer hover:scale-105 transition-transform"
              onClick={() => openProjectModal(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") openProjectModal(i); }}
            >
              <div className="h-40 bg-gray-200 flex items-center justify-center" aria-hidden>
                {/* imagem de capa (se existir) */}
                <img
                  src={projetos[i]?.[0] ?? "/projetos/placeholder.jpg"}
                  alt={`Projeto ${i} - preview`}
                  className="w-full h-40 object-cover"
                />
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-lg text-[#B4D8B3]">Projeto {i}</h4>
                <p className="text-pastel-green/70 text-sm mt-2">
                  Clique para ver mais fotos e detalhes.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-12 px-6">
        <h3 className="text-2xl font-semibold mb-6 text-center text-[#B4D8B3]">Quem Somos</h3>
        <div className="max-w-3xl mx-auto text-center text-pastel-green/80 leading-relaxed">
          <p>
            A TM Studio de Arquitetura nasce do desejo de criar espaços que acolhem, inspiram e refletem a essência de cada pessoa.
            Com uma abordagem sensível e personalizada, buscamos unir estética, conforto e funcionalidade em cada projeto.
          </p>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-12 px-6 bg-pastel-yellow">
        <h3 className="text-2xl font-semibold mb-6 text-center text-[#B4D8B3]">Contato</h3>
        <div className="max-w-md mx-auto text-center">
          <p className="text-pastel-green/80 mb-4">Entre em contato e dê o primeiro passo para transformar seu espaço.</p>
          <div className="flex flex-col space-y-3">
            <div className="p-3 bg-pastel-yellow shadow rounded-lg border border-[#E3DFC8]">Email: contato@tmstudio.com</div>
            <div className="p-3 bg-pastel-yellow shadow rounded-lg border border-[#E3DFC8]">Telefone: (35) 99999-9999</div>
          </div>
        </div>
      </section>

      {/* Modal CARROSSEL */}
      {modalOpen && activeProject && projetos[activeProject] && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          onClick={() => setModalOpen(false)} // clicar fora fecha
        >
          <div
            className="bg-white rounded-xl max-w-3xl w-11/12 md:w-2/3 p-4 relative"
            onClick={(e) => e.stopPropagation()} // evita fechamento ao clicar no conteúdo
          >
            <button
              ref={closeBtnRef}
              aria-label="Fechar"
              className="absolute top-3 right-3 text-gray-800 hover:text-black"
              onClick={() => setModalOpen(false)}
            >
              ✕
            </button>

            {/* Imagem */}
            <div className="w-full h-80 md:h-96 overflow-hidden rounded-lg">
              <img
                src={projetos[activeProject][slideIndex]}
                alt={`Projeto ${activeProject} - imagem ${slideIndex + 1}`}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Controles */}
            <div className="flex items-center justify-between mt-4">
              <button onClick={prevSlide} className="px-4 py-2 bg-gray-200 rounded">◀ Anterior</button>
              <div className="text-sm text-gray-600">
                {slideIndex + 1} / {projetos[activeProject].length}
              </div>
              <button onClick={nextSlide} className="px-4 py-2 bg-gray-200 rounded">Próximo ▶</button>
            </div>

            {/* Thumbnails (opcional) */}
            <div className="mt-4 flex gap-2 overflow-x-auto">
              {projetos[activeProject].map((img, idx) => (
                <button
                  key={img}
                  onClick={() => setSlideIndex(idx)}
                  className={`w-20 h-12 rounded overflow-hidden border ${idx === slideIndex ? "ring-2 ring-pastel-green" : "border-gray-200"}`}
                >
                  <img src={img} alt={`thumb ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Instagram Floating */}
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-5 bg-black w-14 h-14 rounded-full shadow-xl flex items-center justify-center z-30 hover:scale-110 transition-transform"
        aria-label="Instagram"
      >
        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" className="w-7 h-7" />
      </a>

      {/* WhatsApp Floating */}
      <a
        href="https://wa.me/5599999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 bg-[#B4D8B3] w-14 h-14 rounded-full shadow-xl flex items-center justify-center z-30 hover:scale-110 transition-transform"
        aria-label="WhatsApp"
      >
        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-8 h-8" />
      </a>

      {/* Footer */}
      <footer className="py-6 text-center text-pastel-green/70 text-sm mt-10">
        © {new Date().getFullYear()} TM Studio de Arquitetura — Todos os direitos reservados.
      </footer>
    </div>
  );
}
