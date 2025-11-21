
import React from 'react';
import Header from './components/Header';
import StepCard from './components/StepCard';
import RobotIcon from './components/icons/RobotIcon';
import MagicWandIcon from './components/icons/MagicWandIcon';
import GithubIcon from './components/icons/GithubIcon';
import RocketIcon from './components/icons/RocketIcon';
import type { Step } from './types';

const App: React.FC = () => {

  const tutorialSteps: Step[] = [
    {
      stepNumber: 1,
      title: "¡Hola, Google AI Studio!",
      description: "Primero, viaja al increíble mundo de Google AI Studio. Busca el botón mágico que dice 'Create Web App'. ¡Ahí comienza nuestra aventura!",
      image: "https://picsum.photos/seed/ai-studio/600/400",
      bgColor: "bg-gradient-to-br from-blue-500 to-blue-600",
      icon: RobotIcon,
    },
    {
      stepNumber: 2,
      title: "¡Pide tu Deseo Mágico!",
      description: "Ahora, como un genio de la lámpara, dile a la IA qué página web sueñas. Esto se llama 'prompt'. Sé claro y divertido. Por ejemplo: 'Crea una página sobre unicornios que aman la pizza'.",
      image: "https://picsum.photos/seed/prompt/600/400",
      bgColor: "bg-gradient-to-br from-purple-500 to-purple-600",
      icon: MagicWandIcon,
    },
    {
      stepNumber: 3,
      title: "¡Abracadabra! Genera tu App",
      description: "Con tu deseo escrito, presiona el botón de 'Generar'. La IA usará su magia para escribir todo el código por ti. ¡Es como ver a un hechicero en acción!",
      image: "https://picsum.photos/seed/generate/600/400",
      bgColor: "bg-gradient-to-br from-pink-500 to-pink-600",
      icon: MagicWandIcon,
    },
    {
      stepNumber: 4,
      title: "¡Tu App está viva!",
      description: "¡Felicidades! Tu aplicación ha nacido. Puedes jugar con ella y ver cómo funciona. ¡Es tu primera creación con IA!",
      image: "https://picsum.photos/seed/preview/600/400",
      bgColor: "bg-gradient-to-br from-green-500 to-green-600",
      icon: RobotIcon,
    },
    {
      stepNumber: 5,
      title: "¡Vamos a GitHub!",
      description: "Es hora de guardar tu tesoro. Busca un botón para exportar o 'Subir a GitHub'. GitHub es como una biblioteca gigante para guardar todos tus proyectos de código.",
      image: "https://picsum.photos/seed/github-export/600/400",
      bgColor: "bg-gradient-to-br from-gray-700 to-gray-800",
      icon: GithubIcon,
    },
    {
      stepNumber: 6,
      title: "¡Crea tu Repositorio Secreto!",
      description: "En GitHub, dale un nombre a tu proyecto, como 'MiWebDeUnicornios'. Este será tu 'repositorio', una carpeta especial para tu app.",
      image: "https://picsum.photos/seed/github-repo/600/400",
      bgColor: "bg-gradient-to-br from-gray-700 to-gray-800",
      icon: GithubIcon,
    },
    {
      stepNumber: 7,
      title: "¡La Magia de GitHub Pages!",
      description: "Dentro de los ajustes de tu repositorio, busca la sección 'Pages'. Es un hechizo que convierte tu código en una página web real que todos pueden visitar.",
      image: "https://picsum.photos/seed/github-pages/600/400",
      bgColor: "bg-gradient-to-br from-teal-500 to-teal-600",
      icon: GithubIcon,
    },
    {
      stepNumber: 8,
      title: "¡Publica tu Obra Maestra!",
      description: "Elige la rama 'main' (es la principal) y dale a 'Guardar'. GitHub empezará a preparar tu página para el gran lanzamiento. ¡Qué emoción!",
      image: "https://picsum.photos/seed/publish/600/400",
      bgColor: "bg-gradient-to-br from-teal-500 to-teal-600",
      icon: RocketIcon,
    },
    {
      stepNumber: 9,
      title: "¡Tu Web está en Internet!",
      description: "Después de unos minutos, GitHub te dará un enlace. ¡Esa es tu página web! Cópiala y compártela con tus amigos, familia y ¡todo el mundo!",
      image: "https://picsum.photos/seed/live-site/600/400",
      bgColor: "bg-gradient-to-br from-yellow-500 to-orange-500",
      icon: RocketIcon,
    }
  ];

  return (
    <div className="bg-blue-50 min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {tutorialSteps.map(step => (
            <StepCard key={step.stepNumber} step={step} />
          ))}
        </div>
      </main>
      <footer className="text-center py-8 bg-blue-100 mt-12 border-t border-blue-200">
        <p className="text-blue-700 font-semibold">¡Felicidades, pequeño programador!</p>
        <p className="text-blue-600 mt-1">Sigue creando cosas asombrosas. ✨</p>
        
        <div className="mt-8 pt-4 border-t border-blue-200/50 inline-block px-8">
          <p className="text-blue-800 font-medium">
            Autor: Juan Antonio Pila
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;