"use client"; // Importante: Framer Motion necesita ser Client Component en Next.js App Router

import React from "react";
import { motion } from "framer-motion"; // 1. Importamos motion

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:gap-y-20 items-center">
          {/* Texto Principal */}
          <div className="relative z-10 mx-auto max-w-2xl lg:col-span-7 lg:max-w-none lg:pt-6 text-center lg:text-left">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
              Tu camino al trabajo{" "}
              <span className="text-blue-600">empieza acá.</span>
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-8 max-w-xl mx-auto lg:mx-0">
              No dejes que un mal CV te detenga. Diseñamos tu perfil profesional
              con el ojo de expertos en RRHH para que las empresas te llamen
              primero.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-4">
              <a
                href="https://wa.me/tu-numero"
                target="_blank"
                className="rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white shadow-lg hover:bg-blue-700 transition-all transform hover:scale-105 active:scale-95"
              >
                Quiero mi nuevo CV
              </a>
              <a
                href="#servicios"
                className="text-sm font-semibold leading-6 text-slate-900 flex items-center gap-1 group"
              >
                Ver servicios{" "}
                <span
                  aria-hidden="true"
                  className="group-hover:translate-x-1 transition-transform"
                >
                  →
                </span>
              </a>
            </div>
          </div>

          <div className="relative mt-12 sm:mt-24 lg:col-span-5 lg:mt-0 flex justify-center lg:justify-end overflow-visible">
            <motion.div
              // Cambiamos max-w-full y usamos un ancho basado en viewport para mobile (w-[90vw])
              className="relative mx-auto lg:mr-0 w-[85vw] xs:w-[380px] max-w-[380px] rounded-2xl bg-white p-6 sm:p-7 shadow-2xl ring-1 ring-slate-100 duration-300 ease-out lg:hover:rotate-0 lg:hover:scale-105"
              // Suavizamos la rotación inicial para que no "choque" con los bordes de la pantalla
              initial={{ opacity: 0, y: 40, rotate: 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: -2 }} // Una rotación leve hacia el otro lado queda más orgánica
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 15,
                delay: 0.1,
              }}
            >
              {/* Contenido del CV (Igual que antes) */}
              <div className="flex items-center gap-4 mb-6">
                <div className="h-14 w-14 rounded-full bg-slate-100 flex items-center justify-center border-2 border-slate-50">
                  <span className="text-slate-400 font-semibold text-xl">
                    JD
                  </span>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 rounded-full bg-slate-100"></div>
                  <div className="h-3 w-1/2 rounded-full bg-blue-100/50"></div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="h-7 w-7 rounded-lg bg-slate-50 flex items-center justify-center">
                    📞
                  </div>
                  <div className="h-2.5 w-2/3 rounded-full bg-slate-50"></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-7 w-7 rounded-lg bg-slate-50 flex items-center justify-center">
                    📧
                  </div>
                  <div className="h-2.5 w-3/4 rounded-full bg-slate-50"></div>
                </div>

                <div className="pt-4 border-t border-slate-100/50">
                  <div className="h-3.5 w-1/3 rounded-full bg-slate-100 mb-3"></div>
                  <div className="space-y-2">
                    <div className="h-2 w-full rounded-full bg-slate-50"></div>
                    <div className="h-2 w-full rounded-full bg-slate-50"></div>
                    <div className="h-2 w-2/3 rounded-full bg-slate-50"></div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100/50">
                  <div className="h-3.5 w-1/2 rounded-full bg-blue-100 mb-3"></div>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-1 rounded-full bg-blue-600/30"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-2.5 w-3/4 rounded-full bg-slate-100"></div>
                        <div className="h-1.5 w-1/2 rounded-full bg-slate-50"></div>
                        <div className="h-1.5 w-full rounded-full bg-slate-50"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Badge de "Contratado" */}
              <div className="absolute -top-4 -right-4 h-12 w-12 rounded-full bg-green-500 flex items-center justify-center text-white shadow-lg ring-4 ring-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={3}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
