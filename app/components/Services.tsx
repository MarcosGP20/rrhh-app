"use client";
import React from "react";
import { motion } from "framer-motion";

const Features = () => {
  const services = [
    {
      title: "Optimización de CV",
      desc: "Transformamos tu experiencia en una herramienta de marketing que pasa los filtros automáticos (ATS).",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Simulacro de Entrevista",
      desc: "Sesiones personalizadas para perder el miedo y aprender a negociar tu sueldo con éxito.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
      ),
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Perfil de LinkedIn",
      desc: "Posicionamos tu perfil para que aparezcas en las búsquedas de los reclutadores de tu rubro.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      color: "bg-cyan-50 text-cyan-600",
    },
  ];

  return (
    <section id="servicios" className="py-24 bg-white relative overflow-hidden">
      {/* Círculo decorativo de fondo para romper la blancura */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase">
            Servicios Profesionales
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Todo lo que necesitás para ser contratado
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="flex flex-col h-full p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300"
            >
              {/* Icono con contenedor estilizado */}
              <div
                className={`w-12 h-12 rounded-2xl ${s.color} flex items-center justify-center mb-6 shadow-inner`}
              >
                {s.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {s.title}
              </h3>
              <p className="text-slate-600 leading-relaxed mb-6 flex-grow">
                {s.desc}
              </p>

              {/* Link sutil de acción */}
              <div className="pt-6 border-t border-slate-50 mt-auto">
                <span className="text-sm font-bold text-blue-600 group flex items-center gap-2 cursor-pointer">
                  Consultar detalles
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
