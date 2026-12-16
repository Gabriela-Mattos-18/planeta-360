// Tela inteira de aviso fora do portal (página que não existe, parceria não encontrada, e-mail sem parceria): a marca do
// portal em cima, o aviso num cartão e o caminho de volta. Antes era só o aviso com cadeado, sem nada do Planeta 360.
import { LinkBotao } from './Botao'

type Props = {
  titulo: string
  texto: string
  /** Ícone do Remix Icon; o padrão é a bússola, de "endereço que não leva a lugar nenhum". */
  icone?: string
}

export function TelaDeAviso({ titulo, texto, icone = 'ri-compass-3-line' }: Props) {
  return (
    <main data-secao="parceria" className="grid min-h-screen place-items-center p-6">
      <div className="flex w-full max-w-lg flex-col items-center gap-6 text-center">
        <p className="font-display text-[44px] leading-none tracking-[0.005em] text-parceria uppercase">Planeta 360</p>
        <div className="flex w-full flex-col items-center gap-2 rounded-[20px] border border-borda bg-white p-7">
          <span className="mb-1 grid size-12 place-items-center rounded-full bg-secao-tinta text-secao-texto">
            <i className={`${icone} text-2xl`} aria-hidden="true" />
          </span>
          <h1 className="texto-titulo">{titulo}</h1>
          <p className="text-sm leading-normal text-texto-2">{texto}</p>
        </div>
        <LinkBotao to="/" variante="secundario">
          Voltar para a tela inicial
        </LinkBotao>
      </div>
    </main>
  )
}
