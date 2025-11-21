
import React from 'react';
import Header from './components/Header';
import StepCard from './components/StepCard';
import RobotIcon from './components/icons/RobotIcon';
import MagicWandIcon from './components/icons/MagicWandIcon';
import GithubIcon from './components/icons/GithubIcon';
import RocketIcon from './components/icons/RocketIcon';
import type { Step } from './types';

const App: React.FC = () => {

  // Updated steps with Vercel and Game Configs
  const tutorialSteps: Step[] = [
    {
      stepNumber: 1,
      title: "¡Hola, Google AI Studio!",
      description: "Accede a aistudio.google.com e inicia sesión con tu cuenta de Google. Busca el botón azul 'Create New' en la esquina superior izquierda. Este es tu centro de mando donde la Inteligencia Artificial se convierte en tu compañera de programación.",
      image: "https://picsum.photos/seed/step1_ai/600/400",
      bgColor: "bg-gradient-to-br from-blue-500 to-indigo-600",
      icon: RobotIcon,
      gameConfig: {
        type: 'clicker',
        instruction: "¡Haz clic rápido para iniciar sesión en la nave espacial!",
        target: 5,
        buttonLabel: "LOGIN"
      }
    },
    {
      stepNumber: 2,
      title: "¡Pide tu Deseo (El Prompt)!",
      description: "La clave está en el 'Prompt'. Usa esta fórmula maestra: ROL (Ej: Eres un experto web) + MISIÓN (Crea una landing page) + DETALLES (fondo oscuro, tipografía neón). Cuanto más específico seas, mejor será el resultado.",
      image: "https://picsum.photos/seed/step2_prompt/600/400",
      bgColor: "bg-gradient-to-br from-purple-500 to-fuchsia-600",
      icon: MagicWandIcon,
      gameConfig: {
        type: 'typing',
        instruction: "Escribe la palabra clave para empezar:",
        typingTarget: "Experto",
      }
    },
    {
      stepNumber: 3,
      title: "¡Abracadabra! Generando",
      description: "Al presionar 'Run', la IA comenzará a escribir código HTML, CSS y JavaScript. No te asustes por el texto técnico; observa el panel de vista previa (Preview) a la derecha para ver cómo tu web se construye visualmente en tiempo real.",
      image: "https://picsum.photos/seed/step3_code/600/400",
      bgColor: "bg-gradient-to-br from-pink-500 to-rose-600",
      icon: MagicWandIcon,
      gameConfig: {
        type: 'clicker',
        instruction: "¡Genera código presionando 'RUN'!",
        target: 8,
        buttonLabel: "RUN CODE"
      }
    },
    {
      stepNumber: 4,
      title: "¡Prueba y Mejora (Iteración)!",
      description: "¿El botón es muy pequeño? ¿El color no te gusta? No necesitas saber código. Simplemente escribe en el chat: 'Haz el botón más grande' o 'Cambia el fondo a un degradado espacial'. La IA reescribirá el código por ti.",
      image: "https://picsum.photos/seed/step4_refine/600/400",
      bgColor: "bg-gradient-to-br from-green-500 to-emerald-600",
      icon: RobotIcon,
      gameConfig: {
        type: 'memory',
        instruction: "Encuentra los pares para mejorar la web:",
        memoryItems: [
            { id: '1a', content: 'Botón', matchId: '1' },
            { id: '1b', content: 'Grande', matchId: '1' },
            { id: '2a', content: 'Fondo', matchId: '2' },
            { id: '2b', content: 'Espacial', matchId: '2' }
        ]
      }
    },
    {
      stepNumber: 5,
      title: "¡Conexión con GitHub!",
      description: "Cuando tu obra maestra esté lista, busca el icono de GitHub (o el botón 'Export') en la parte superior derecha del editor. Esto vinculará tu proyecto con GitHub para guardarlo en la nube de forma segura y permanente.",
      image: "https://picsum.photos/seed/step5_export/600/400",
      bgColor: "bg-gradient-to-br from-gray-700 to-gray-900",
      icon: GithubIcon,
      gameConfig: {
        type: 'switch',
        instruction: "Conecta el cable a GitHub",
        buttonLabel: "CONECTAR"
      }
    },
    {
      stepNumber: 6,
      title: "¡Crea tu Repositorio!",
      description: "Se abrirá una ventana emergente. Debes darle un nombre a tu repositorio (tu carpeta en la nube). Consejo Pro: usa minúsculas y guiones, sin espacios (ej: mi-super-web). Marca la casilla 'Public' y haz clic en 'Create Repository'.",
      image: "https://picsum.photos/seed/step6_repo/600/400",
      bgColor: "bg-gradient-to-br from-slate-600 to-slate-800",
      icon: GithubIcon,
      gameConfig: {
        type: 'quiz',
        instruction: "Elige el nombre correcto para el repo:",
        options: ["Mi Web Increible", "mi-web-increible"],
        correctAnswer: 1
      }
    },
    {
      stepNumber: 7,
      title: "¡Configura GitHub Pages!",
      description: "Ahora ve a github.com y entra en tu nuevo repositorio. En la barra de herramientas superior, haz clic en la pestaña 'Settings' (el engranaje). Luego, en el menú lateral izquierdo, busca y haz clic en la sección 'Pages'.",
      image: "https://picsum.photos/seed/step7_settings/600/400",
      bgColor: "bg-gradient-to-br from-teal-500 to-cyan-600",
      icon: GithubIcon,
      gameConfig: {
        type: 'clicker',
        instruction: "¡Busca y haz click en el engranaje!",
        target: 3,
        buttonLabel: "SETTINGS"
      }
    },
    {
      stepNumber: 8,
      title: "¡Lanzamiento Mundial!",
      description: "Dentro de Pages, bajo 'Build and deployment', verás la opción 'Branch'. Haz clic en el menú que dice 'None' y selecciona 'main'. Asegúrate que la carpeta sea '/ (root)' y pulsa el botón 'Save'. ¡El despliegue ha comenzado!",
      image: "https://picsum.photos/seed/step8_launch/600/400",
      bgColor: "bg-gradient-to-br from-orange-500 to-red-500",
      icon: RocketIcon,
      gameConfig: {
        type: 'switch',
        instruction: "Cambia la rama a MAIN para despegar",
        buttonLabel: "DEPLOY"
      }
    },
    {
      stepNumber: 9,
      title: "¡Tu Link Mágico!",
      description: "Espera unos instantes y refresca la página de GitHub. En la parte superior aparecerá un recuadro con un enlace (ej: usuario.github.io/repo). ¡Felicidades! Ese enlace es público y puedes enviárselo a cualquier persona en el mundo.",
      image: "https://picsum.photos/seed/step9_link/600/400",
      bgColor: "bg-gradient-to-br from-yellow-500 to-amber-600",
      icon: RocketIcon,
      gameConfig: {
        type: 'clicker',
        instruction: "¡Celebra! Haz click para soltar confeti",
        target: 10,
        buttonLabel: "¡FIESTA!"
      }
    },
    {
      stepNumber: 10,
      title: "¡Nivel Pro: Vercel!",
      description: "Para velocidades de carga instantáneas, ve a vercel.com y regístrate con GitHub. Haz clic en 'Add New Project', selecciona tu repositorio de la lista y dale a 'Deploy'. Vercel actualizará tu web automáticamente cada vez que cambies el código.",
      image: "https://picsum.photos/seed/step10_vercel/600/400",
      bgColor: "bg-gradient-to-br from-black to-gray-800 border border-gray-700",
      icon: RocketIcon,
      gameConfig: {
        type: 'switch',
        instruction: "Activa el modo TURBO con Vercel",
        buttonLabel: "TURBO MODE"
      }
    }
  ];

  // Updated Logo URL
  const JUAN_CREATIVE_LOGO = "https://juanantoniopila.com/wp-content/uploads/elementor/thumbs/cropped-logo-web-02-02-02-qy2fnhpyzdi6xttdg5faws7vwk2faknvtuzvkjbp4m.png";

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans">
      <Header logoUrl={JUAN_CREATIVE_LOGO} />
      
      <main className="container mx-auto px-4 py-12 flex-grow">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-6 py-2">
            Guía Mágica Interactiva
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed">
            Aprende a crear tu web jugando. Gira cada tarjeta para completar el minijuego y avanzar en tu conocimiento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 perspective-origin-center">
          {tutorialSteps.map(step => (
            <StepCard key={step.stepNumber} step={step} />
          ))}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-16 mt-20">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-10">
             <p className="text-3xl text-slate-800 font-bold mb-3">¡Misión Cumplida!</p>
             <p className="text-slate-500">Ahora tienes los superpoderes para crear lo que imagines.</p>
          </div>
          
          <div className="inline-flex flex-col items-center justify-center p-8 bg-gradient-to-b from-slate-50 to-white rounded-2xl border border-slate-100 shadow-sm transform hover:-translate-y-1 transition-transform duration-300">
            <p className="text-xs text-slate-400 uppercase tracking-[0.2em] font-bold mb-3">Diseñado con pasión por</p>
            <div className="relative">
                <p className="text-3xl font-black text-slate-800 font-['Fredoka'] tracking-wide z-10 relative">
                  Juan Antonio Pila
                </p>
                <div className="absolute -bottom-2 left-0 w-full h-3 bg-yellow-300/50 -rotate-1 -z-0 rounded-full"></div>
            </div>
          </div>
        </div>
      </footer>
      
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

export default App;
