'use client';

import { useState } from 'react';

const preguntas = [
  "¿Cuál es tu mayor fantasía?",
  "¿Qué es lo más atrevido que has hecho?",
  "¿Cuál fue tu primer beso? ¿Cómo fue?",
  "¿Qué te pone nervioso de una chica?",
  "¿Qué parte del cuerpo de una mujer te atrae más?",
  "¿Has tenido algún sueño erótico recientemente?",
  "¿Qué te gustaría que te hicieran en una cita?",
  "¿Prefieres dar o recibir?",
  "¿Cuál es tu zona erógena favorita?",
  "¿Alguna vez has practicado sexting?",
  "¿Qué prenda de ropa femenina te vuelve loco?",
  "¿Dónde es el lugar más atrevido donde lo has hecho?",
  "¿Qué es lo que más te excita de una mujer?",
  "¿Tienes algún fetiche secreto?",
  "¿Qué posición es tu favorita?",
  "¿Alguna vez has visto contenido para adultos con alguien más?",
  "¿Qué te gustaría experimentar por primera vez?",
  "¿Cómo te gusta que te besen?",
  "¿Qué opinas de los juegos previos?",
  "¿Te gusta hablar sucio?",
  "¿Alguna vez has tenido un encuentro de una noche?",
  "¿Qué piensas de hacer el amor en público?",
  "¿Cuál es tu tipo de lencería favorita en una mujer?",
  "¿Te gustaría probar juguetes en pareja?",
  "¿Qué tan importante es la química sexual para ti?",
  "¿Has tenido fantasías conmigo?",
  "¿Qué te gustaría que hiciéramos juntos?",
  "¿Qué tan aventurero eres en la intimidad?",
  "¿Alguna vez has grabado algo íntimo?",
  "¿Qué es lo más loco que harías por amor?"
];

export default function Home() {
  const [preguntasUsadas, setPreguntasUsadas] = useState<number[]>([]);
  const [preguntaActual, setPreguntaActual] = useState<number | null>(null);
  const [contador, setContador] = useState(0);

  const obtenerPreguntaAleatoria = () => {
    if (preguntasUsadas.length === preguntas.length) {
      // Reiniciar si se usaron todas las preguntas
      setPreguntasUsadas([]);
      setContador(0);
    }

    let nuevaPregunta;
    do {
      nuevaPregunta = Math.floor(Math.random() * preguntas.length);
    } while (preguntasUsadas.includes(nuevaPregunta) && preguntasUsadas.length < preguntas.length);

    setPreguntaActual(nuevaPregunta);
    setPreguntasUsadas([...preguntasUsadas, nuevaPregunta]);
    setContador(contador + 1);
  };

  const reiniciar = () => {
    setPreguntasUsadas([]);
    setPreguntaActual(null);
    setContador(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-red-500 to-purple-600 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Preguntas Hot 🔥
            </h1>
            <p className="text-gray-600 text-lg">
              Para conocer mejor a ese chico especial
            </p>
          </div>

          {preguntaActual !== null ? (
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 min-h-[200px] flex items-center justify-center">
                <p className="text-2xl md:text-3xl font-semibold text-gray-800 text-center">
                  {preguntas[preguntaActual]}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <button
                  onClick={obtenerPreguntaAleatoria}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold py-4 px-8 rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  Siguiente Pregunta ➜
                </button>
                
                <button
                  onClick={reiniciar}
                  className="w-full bg-gray-200 text-gray-700 font-semibold py-3 px-8 rounded-full hover:bg-gray-300 transition-all duration-200"
                >
                  Reiniciar
                </button>
              </div>

              <div className="text-center">
                <p className="text-gray-500">
                  Pregunta {contador} de {preguntas.length}
                </p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-gradient-to-r from-pink-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(contador / preguntas.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8">
                <p className="text-gray-600 text-center text-lg leading-relaxed">
                  ¿Lista para descubrir más sobre él? 💕
                  <br />
                  <br />
                  Estas preguntas te ayudarán a conocer su lado más atrevido y divertido.
                  ¡Prepárate para respuestas sinceras y sorprendentes!
                </p>
              </div>

              <button
                onClick={obtenerPreguntaAleatoria}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-5 px-8 rounded-full text-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Comenzar 🔥
              </button>

              <div className="text-center text-sm text-gray-500">
                {preguntas.length} preguntas picantes esperándote
              </div>
            </div>
          )}
        </div>

        <div className="text-center mt-6 text-white/80 text-sm">
          Recuerda: respeto y consentimiento siempre primero ❤️
        </div>
      </div>
    </div>
  );
}
