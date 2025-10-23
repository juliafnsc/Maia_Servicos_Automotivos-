import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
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
            <h2 className=" text-1xl font-bold ">MAIA 
            <span className="text-1xl font-bold text-primary"> SERVIÇOS AUTOMOTIVOS</span> </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Maia Serviços Automotivos. Todos os direitos reservados.
          </p>
        </div>
      </div> 
    </footer>
  )
}
