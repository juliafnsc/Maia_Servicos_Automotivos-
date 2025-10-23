import { CheckCircle } from "lucide-react"

const features = [
  "Mais de xx anos de experiência no mercado",
  "Equipe de profissionais certificados",
  "Equipamentos modernos e tecnologia de ponta",
  "Peças originais e de qualidade garantida",
  "Atendimento personalizado e transparente",
  "Garantia em todos os serviços realizados",
]

export function About() {
  return (
    <section id="sobre" className="py-20 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
              Quem <span className="text-primary">Somos Nós</span>
            </h2>
            <p className="text-lg leading-relaxed mb-6">
              O Maia Serviços Automotiva é referencia em serviços automotivos, oferecendo soluções completa para seu veiculo com qualidade e confiança.
            </p>
            <p className="text-lg leading-relaxed mb-8">
              Nossa missão é proporcionar a melhor experiência em manutenção automotiva, combinando expertise técnica,
              atendimento excepcional e preços justos.
            </p>
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="text-primary flex-shrink-0 mt-1" size={20} />
                  <span className="text-base">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-muted rounded-lg overflow-hidden">
              <img src="/oficina-mec-nica-moderna-com-carros-e-equipamentos.jpg" alt="Oficina Autocenter" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-8 rounded-lg shadow-xl">
              <div className="text-4xl font-bold">xx+</div>
              <div className="text-sm">Anos de Experiência</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
