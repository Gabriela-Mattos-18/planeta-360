// Confirmação antes de uma ação que não se desfaz (retirar, revogar): o modal do portal no lugar do window.confirm, que
// abria a caixa cinza do navegador, fora da identidade do portal e sem o nome de quem é afetado em destaque.
import { useState, type ReactNode } from 'react'
import { Botao } from './Botao'
import { Modal } from './Modal'

type Props = {
  aberto: boolean
  titulo: string
  children: ReactNode
  /** O nome do botão que confirma ("Retirar destinação", "Revogar acesso"). */
  confirmar: string
  icone?: string
  /** Quem chama trata a falha (mostra o aviso na tela) e fecha o modal. */
  aoConfirmar: () => void | Promise<void>
  aoFechar: () => void
}

export function Confirmacao({ aberto, titulo, children, confirmar, icone, aoConfirmar, aoFechar }: Props) {
  const [enviando, setEnviando] = useState(false)
  // Quem chama limpa o item ao fechar; o texto continua o último até o modal sumir (120 ms), em vez de esvaziar no meio da saída.
  const [mostrado, setMostrado] = useState(children)
  if (aberto && mostrado !== children) setMostrado(children)

  async function confirmarAgora() {
    setEnviando(true)
    try {
      await aoConfirmar()
    } finally {
      setEnviando(false)
    }
  }

  return (
    <Modal titulo={titulo} aberto={aberto} aoFechar={() => !enviando && aoFechar()}>
      <div className="text-sm leading-normal font-medium text-texto-2">{aberto ? children : mostrado}</div>
      <div className="flex flex-wrap gap-3">
        <Botao icone={icone} carregando={enviando} onClick={confirmarAgora}>
          {confirmar}
        </Botao>
        <Botao variante="secundario" disabled={enviando} onClick={aoFechar}>
          Agora não
        </Botao>
      </div>
    </Modal>
  )
}
