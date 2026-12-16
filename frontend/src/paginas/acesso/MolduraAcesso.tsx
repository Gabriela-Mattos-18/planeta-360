// Moldura das telas de acesso (Figma A01): cartão azul com o selo à esquerda e o formulário à direita. [ITEM-3]
import type { ReactNode } from 'react'
import { LogoPlaneta360 } from '../../componentes/LogoPlaneta360'

export function MolduraAcesso({ titulo, children }: { titulo: ReactNode; children: ReactNode }) {
  return (
    // No celular o cartão encolhe (selo, nome e margens menores) para o formulário aparecer sem tanta rolagem; com o nome em
    // 104 px, "PLANETA" passava da borda do cartão.
    <div data-secao="parceria" className="flex min-h-screen flex-col gap-4 p-4 sm:gap-6 sm:p-8">
      <p className="texto-sobretitulo text-texto-2">Planeta 360 / Acesso</p>

      <div className="grid flex-1 gap-6 lg:grid-cols-[736fr_688fr]">
        <section className="padrao-diagonal flex flex-col justify-center gap-4 overflow-hidden rounded-[28px] bg-secao p-6 text-white sm:gap-5 sm:p-12">
          <div className="flex flex-col gap-3 sm:gap-[18px]">
            {/* O selo da edição e a logo do portal: lado a lado no celular, um sobre o outro a partir de 640 px. */}
            <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-6">
              <span className="grid size-[72px] shrink-0 place-items-center rounded-full bg-white sm:size-[140px]">
                <img src="/logo-planeta-atlantida-2027.png" alt="Planeta Atlântida 2027" width={120} height={120} className="size-[62px] sm:size-[120px]" />
              </span>
              <LogoPlaneta360 negativa className="h-auto w-[156px] sm:w-[340px]" />
            </div>
            <p className="text-sm font-bold tracking-[0.16em] uppercase">Portal do Patrocinador</p>
          </div>
          <p className="text-sm leading-normal max-sm:hidden">
            Materiais, prazos, resultados e documentos.
            <br />
            Cada patrocinador visualiza apenas a sua empresa.
          </p>
          <p className="text-sm leading-normal">Sem acesso? Confirme com a RBS qual e-mail foi liberado.</p>
        </section>

        <section className="flex flex-col items-center justify-center gap-6 py-2 sm:p-6">
          <h1 className="max-w-[532px] text-center font-display text-[44px] leading-[0.92] sm:text-[56px] tracking-[0.005em] text-secao uppercase">
            {titulo}
          </h1>
          {children}
        </section>
      </div>
    </div>
  )
}
