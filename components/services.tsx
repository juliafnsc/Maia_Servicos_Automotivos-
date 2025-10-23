import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wrench, Droplet, Gauge, Zap, Settings, Car } from "lucide-react"
import Image from "next/image"

const services = [
  {
    icon: Wrench,
    title: "Manutenção Preventiva",
    description: "Revisões completas para manter seu veículo sempre em perfeito estado.",
    image: "/manutencao-preventiva.jpg", 
  },
  {
    icon: Droplet,
    title: "Troca de Óleo",
    description: "Troca de óleo e filtros com produtos de qualidade premium.",
    image: "/troca-oleo.jpg",  },
  {
    icon: Gauge,
    title: "Suspensão e Freios",
    description: "Serviços especializados em sistema de freios e suspensão.",
    image: "/suspensao-freios.jpg",
  },
  {
    icon: Zap,
    title: "Sistema Elétrico",
    description: "Diagnóstico e reparo de sistemas elétricos e eletrônicos.",
    image: "/sistema-eletrico.jpg",
  },
  {
    icon: Settings,
    title: "Motor",
    description: "Manutenção e reparos completos do motor do seu veículo.",
    image: "/motor.jpg",
  },
  {
    icon: Car,
    title: "Diagnóstico Completo",
    description: "Análise computadorizada para identificar problemas rapidamente.",
    image: "/diagnostico-computadorizado.jpg",
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
            Nossos <span className="text-primary">Serviços</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Oferecemos uma ampla gama de serviços automotivos para manter seu veículo funcionando perfeitamente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="border-2 hover:border-primary transition-colors overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <service.icon className="text-primary-foreground" size={24} />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
