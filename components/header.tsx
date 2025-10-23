"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-secondary text-secondary-foreground shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center overflow-hidden">
              <Image
                src="/logomaia.jpg"
                alt="Logo Maia"
                width={64}
                height={64}
                className="object-cover"
                priority
              />
            </div>
            
            <h2 className=" text-2xl font-bold ">MAIA
            <span className="text-2xl font-bold text-primary"> SERVIÇOS AUTOMOTIVOS</span>
            </h2>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("inicio")} className="hover:text-primary transition-colors">
              Início
            </button>
            <button onClick={() => scrollToSection("servicos")} className="hover:text-primary transition-colors">
              Serviços
            </button>
            <button onClick={() => scrollToSection("sobre")} className="hover:text-primary transition-colors">
              Quem Somos
            </button>
            <Button
              onClick={() => scrollToSection("contato")}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Contato
            </Button>
          </nav>

          {/* MENU MOBILE */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* DROPDOWN MOBILE */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-left hover:text-primary transition-colors"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("servicos")}
              className="text-left hover:text-primary transition-colors"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection("sobre")}
              className="text-left hover:text-primary transition-colors"
            >
              Quem Somos
            </button>
            <Button
              onClick={() => scrollToSection("contato")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 w-full"
            >
              Contato
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
