import bandana from './assets/bandana.webp'
import scrunchie from './assets/scrunchie.webp'
import plaquinha from './assets/plaquinha.webp'

// Troque pelo WhatsApp do ateliê: 55 + DDD + número, só os dígitos.
export const WHATSAPP = '5500000000000'

export function linkWhatsApp(mensagem) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`
}

export const mensagemGeral =
  'Oi, Pataflori! Vim pelo site e quero combinar um acessório com o meu pet. Ele se chama ___ e o pescoço dele mede ___ cm.'

export const mensagemDuvida = 'Oi, Pataflori! Vim pelo site e tenho uma dúvida:'

// "\n" quebra a linha da descrição no mesmo ponto do layout.
// "posicao" coloca a foto no cartão como no layout original (porcentagens do cartão).
export const produtos = [
  {
    id: 'bandanas',
    rotulo: 'Pro seu pet',
    nome: 'Bandanas',
    numero: '01',
    descricao: 'A fofura dele ganha\num toque de cor.',
    imagem: bandana,
    largura: 309,
    altura: 277,
    alt: 'Bandana xadrez rosa e amarela com laço',
    fundo: 'rosa',
    posicao: { left: '14.2%', top: '17.6%', width: '74.5%' },
    mensagem:
      'Oi, Pataflori! Vim pelo site e quero uma bandana. Meu pet se chama ___ e o pescoço dele mede ___ cm.',
  },
  {
    id: 'scrunchies',
    rotulo: 'Pra você',
    nome: 'Scrunchies',
    numero: '02',
    descricao: 'Um elástico de cabelo\npra entrar na combinação.',
    imagem: scrunchie,
    largura: 292,
    altura: 251,
    alt: 'Scrunchie xadrez rosa e amarelo',
    fundo: 'amarelo',
    posicao: { left: '14.9%', top: '20.3%', width: '70.4%' },
    mensagem: 'Oi, Pataflori! Vim pelo site e quero um scrunchie para combinar com o meu pet.',
  },
  {
    id: 'plaquinhas',
    rotulo: 'Com o nome dele',
    nome: 'Plaquinhas',
    numero: '03',
    descricao: 'O nome do seu xodó\nnum detalhe especial.',
    imagem: plaquinha,
    largura: 207,
    altura: 262,
    alt: 'Plaquinha de identificação rosa em forma de flor, com argola dourada',
    fundo: 'rosa-bebe',
    posicao: { left: '25.3%', top: '21.1%', width: '49.9%' },
    mensagem: 'Oi, Pataflori! Vim pelo site e quero uma plaquinha com o nome do meu pet: ___.',
  },
]

export const passos = [
  {
    titulo: 'Escolha o modelo',
    texto: 'Toque em “Quero” na peça. A conversa no WhatsApp abre com o pedido escrito.',
  },
  {
    titulo: 'Meça o pescoço do seu pet',
    texto: 'Passe a fita onde a coleira fica, some 2 dedos de folga e mande a medida em centímetros.',
  },
  {
    titulo: 'Receba em casa',
    texto: 'A peça fica pronta em até 7 dias úteis e segue pelos Correios.',
  },
]

// Depoimentos de EXEMPLO, como no layout. Troque por depoimentos reais,
// com autorização do tutor, e apague "exemplo: true".
// Se a lista ficar vazia, a seção some da página.
export const depoimentos = [
  {
    texto: 'A bandana chegou certinha no pescoço da Mel, e todo mundo no parque pergunta onde eu comprei.',
    tutor: 'Júlia',
    complemento: 'tutora da Mel (shih-tzu)',
    cor: 'rosa',
    exemplo: true,
  },
  {
    texto: 'Pedi o kit para mim e para o Paçoca. Agora a gente sai na rua igualzinho.',
    tutor: 'Rafael',
    complemento: 'tutor do Paçoca (vira-lata caramelo)',
    cor: 'amarelo',
    exemplo: true,
  },
  {
    texto: 'O gorrinho da Nina é tão macio que ela nem tenta tirar.',
    tutor: 'Carla',
    complemento: 'tutora da Nina (siamesa)',
    cor: 'rosa',
    exemplo: true,
  },
]

export const perguntas = [
  {
    pergunta: 'Como tiro a medida do meu pet?',
    resposta:
      'Passe uma fita métrica no pescoço, onde a coleira fica, e some 2 dedos de folga. Sem fita, use um barbante e meça na régua. P vai até 30 cm, M de 31 a 40 cm e G de 41 a 50 cm.',
  },
  {
    pergunta: 'Quanto tempo demora para chegar?',
    resposta: 'Até 7 dias úteis para fazer a peça, mais o prazo dos Correios para o seu CEP.',
  },
  {
    pergunta: 'Posso lavar na máquina?',
    resposta: 'Pode, no ciclo delicado e dentro de um saquinho de lavar roupa. Seque à sombra.',
  },
  {
    pergunta: 'E se o tamanho não servir?',
    resposta: 'A gente ajusta ou refaz a peça se você avisar em até 7 dias depois da entrega.',
  },
  {
    pergunta: 'Vocês fazem peças para gatos?',
    resposta: 'Fazemos: bandanas e plaquinhas a partir do tamanho P.',
  },
]
