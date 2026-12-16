// A logo oficial do Planeta 360 (public/logo-planeta-360.svg, o arquivo da marca com o quadrado recortado em volta da arte).
// Em fundo claro vai no degradê original; `negativa` a deixa branca, para o cartão azul do login, com o mesmo arquivo.
// Quem usa dá o tamanho por um lado só (`w-[136px] h-auto` ou `h-10 w-auto`): o outro segue a proporção da arte.
// `emLinha` põe "PLANETA" e "360" lado a lado (menu e barra do celular): recorta as duas linhas do mesmo arquivo, sem mexer
// na arte; aí o tamanho vem só da largura (`w-full`, `w-[180px]`).
type Props = {
  className?: string
  negativa?: boolean
  emLinha?: boolean
}

const ARQUIVO = '/logo-planeta-360.svg'

/** A área do viewBox do arquivo e as duas linhas da arte, nas mesmas coordenadas, medidas na máscara da logo. */
const ARTE = { x: 93, y: 267, largura: 894 }
const LINHAS = [
  { nome: 'planeta', x: 103, y: 268, largura: 881, altura: 261 },
  { nome: '360', x: 95, y: 549, largura: 888, altura: 261 },
]

export function LogoPlaneta360({ className = '', negativa = false, emLinha = false }: Props) {
  const cor = negativa ? 'brightness-0 invert' : ''
  if (emLinha) {
    // Cada linha é uma janela com a proporção dela; a imagem inteira passa por trás, deslocada até a linha certa. As margens
    // em % contam sobre a largura da janela, nos dois eixos.
    return (
      <span role="img" aria-label="Planeta 360" className={`flex gap-[4%] select-none ${className}`}>
        {LINHAS.map((linha) => (
          <span
            key={linha.nome}
            className="block min-w-0 overflow-hidden"
            style={{ flex: `${linha.largura} 1 0`, aspectRatio: `${linha.largura} / ${linha.altura}` }}
          >
            <img
              src={ARQUIVO}
              alt=""
              draggable={false}
              className={`block h-auto max-w-none ${cor}`}
              style={{
                width: `${(ARTE.largura / linha.largura) * 100}%`,
                marginLeft: `${(-(linha.x - ARTE.x) / linha.largura) * 100}%`,
                marginTop: `${(-(linha.y - ARTE.y) / linha.largura) * 100}%`,
              }}
            />
          </span>
        ))}
      </span>
    )
  }
  return <img src={ARQUIVO} alt="Planeta 360" width={894} height={546} className={`select-none ${cor} ${className}`} draggable={false} />
}
