import { FlorLogo } from './Flores.jsx'

export default function Logo({ pequeno = false }) {
  return (
    <a className={pequeno ? 'logo logo--pequeno' : 'logo'} href="#topo" aria-label="Pataflori, voltar ao início">
      <FlorLogo tamanho={pequeno ? 24 : 28} />
      <span>pataflori</span>
    </a>
  )
}
