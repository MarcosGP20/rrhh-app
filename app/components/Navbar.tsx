"use client";

import React, { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-gray-100/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo - Branding */}
          <div className="flex flex-shrink-0 items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">I</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Impulso<span className="text-blue-600">CV</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="#servicios"
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Servicios
            </Link>
            <Link
              href="#proceso"
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Cómo funciona
            </Link>
            <Link
              href="#nosotros"
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Quiénes somos
            </Link>
          </div>

          {/* CTA Button and Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="https://wa.me/tu-numero-aca"
              target="_blank"
              className="hidden md:inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-700 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              Mejorar mi CV
            </Link>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:outline-none"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">Abrir menú principal</span>
              {!isMobileMenuOpen ? (
                <svg
                  className="block h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-72 border-b border-slate-200 opacity-100" : "max-h-0 opacity-0"} overflow-hidden bg-white`}
      >
        <div className="space-y-2 px-4 pb-6 pt-2">
          <Link
            href="#servicios"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
          >
            Servicios
          </Link>
          <Link
            href="#proceso"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
          >
            Cómo funciona
          </Link>
          <Link
            href="#nosotros"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
          >
            Quiénes somos
          </Link>
          <div className="pt-4">
            <Link
              href="https://wa.me/tu-numero-aca"
              target="_blank"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-center rounded-lg bg-blue-600 px-3 py-4 text-base font-bold text-white shadow-sm hover:bg-blue-700 active:scale-95 transition-transform"
            >
              Mejorar mi CV
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
