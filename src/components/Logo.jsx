import { Link } from 'react-router-dom'
import cerebro from '../assets/logo/cerebro-pequeno.webp'
import letreiroAzul from '../assets/logo/letreiro-azul.svg'
import letreiroBranco from '../assets/logo/letreiro-branco.svg'
import './Logo.css'

// Logo do instituto: cérebro + letreiro "PSI & DH".
// Use claro={true} sobre fundos escuros (letreiro branco).
export default function Logo({ claro = false, tamanho = 'normal' }) {
  return (
    <Link
      to="/"
      className={`logo logo--${tamanho}`}
      aria-label="Instituto PSI&DH — página inicial"
    >
      <img className="logo__cerebro" src={cerebro} alt="" width="72" height="59" />
      <img
        className="logo__letreiro"
        src={claro ? letreiroBranco : letreiroAzul}
        alt=""
        width="150"
        height="26"
      />
    </Link>
  )
}
