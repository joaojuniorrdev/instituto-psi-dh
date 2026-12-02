import fotoPsicologia from '../assets/fotos/psicologia.jpg'
import fotoPrimeirosSocorros from '../assets/fotos/primeiros-socorros.jpg'
import fotoConsultoria from '../assets/fotos/consultoria.jpg'
import fotoMergulho from '../assets/fotos/mergulho.jpg'

// As quatro áreas de atuação do instituto.
// "id" é usado no endereço: /areas-de-atuacao?area=id
// "foto" aparece no card da página inicial (créditos em assets/fotos/CREDITOS.md)
export const AREAS = [
  {
    id: 'psicologia',
    numero: '01',
    titulo: 'Psicologia',
    resumo:
      'Atendimento psicológico individual, acolhimento e orientação para pessoas em diferentes fases da vida.',
    cor: 'oceano',
    foto: fotoPsicologia,
  },
  {
    id: 'primeiros-socorros',
    numero: '02',
    titulo: 'Primeiros Socorros',
    resumo:
      'Treinamentos práticos para escolas e empresas, preparando equipes para agir com segurança.',
    cor: 'vermelho',
    foto: fotoPrimeirosSocorros,
  },
  {
    id: 'consultoria-empresarial',
    numero: '03',
    titulo: 'Consultoria Empresarial',
    resumo: 'Saúde mental no trabalho, clima organizacional e desenvolvimento de equipes.',
    cor: 'oceano',
    foto: fotoConsultoria,
  },
  {
    id: 'mergulho',
    numero: '04',
    titulo: 'Mergulho',
    resumo:
      'A origem do instituto: atividades e formação ligadas ao mergulho e à segurança na água.',
    cor: 'oceano-claro',
    foto: fotoMergulho,
  },
]
