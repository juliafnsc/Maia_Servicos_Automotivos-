"use client"

import { Button } from "@/components/ui/button"
import { Wrench } from "lucide-react"

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contato")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="inicio" className="pt-20 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
              <Wrench size={40} className="text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Seu veículo em <span className="text-primary">mãos especializadas</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Serviços automotivos de qualidade com profissionais experientes. Cuidamos do seu carro com dedicação e
            excelência.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8"
              onClick={scrollToContact}
            >
              Agende seu serviço
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-2 border-primary text-secondary-foreground hover:bg-primary hover:text-primary-foreground bg-transparent"
              onClick={() => {
                const element = document.getElementById("servicos")
                if (element) element.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Conheça nossos serviços
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
