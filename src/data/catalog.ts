import heroCorridaOrlaImg from '../assets/images/hero_corrida_orla_1797268187211.jpg';
import orlaShieldVerdeImg from '../assets/images/orla_shield_verde_1797268188014.jpg';
import farolFireLaranjaImg from '../assets/images/farol_fire_laranja_1797268188112.jpg';
import pitubaAeroAzulImg from '../assets/images/pituba_aero_azul_1797268188308.jpg';
import baixaPaceSportImg from '../assets/images/baixa_pace_sport_1797268188701.jpg';
import testeUv400RealImg from '../assets/images/teste_uv400_real_1797268190009.jpg';

export type ProductCategoryFilter = 'todos' | 'sol-forte' | 'alta-velocidade' | 'baixa-pace';

export interface FilterOption {
  id: ProductCategoryFilter;
  label: string;
}

export const CATALOG_FILTERS: FilterOption[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'sol-forte', label: 'Sol Forte' },
  { id: 'alta-velocidade', label: 'Alta Velocidade' },
  { id: 'baixa-pace', label: 'Meus Baixa Pace' },
];

export interface ProductVariant {
  id: string;
  label: string;
  lensSpec: string;
  swatchHex: string;
  frameHex: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ProductModel {
  id: string;
  name: string;
  categoryTag: string;
  filterKey: Exclude<ProductCategoryFilter, 'todos'>;
  lensIndicator: string;
  tagline: string;
  weightGrams: number;
  idealFor: string;
  priceCash: number;
  installmentsCount: number;
  installmentValue: number;
  variants: ProductVariant[];
}

export const PRODUCTS: ProductModel[] = [
  {
    id: 'orla-shield',
    name: "LA'ELE Orla Shield",
    categoryTag: 'COBERTURA AMPLIADA',
    filterKey: 'sol-forte',
    lensIndicator: 'Proteção UV400 · Polarizada',
    tagline: 'Escudo amplo branco com lente espelhada para o sol direto da Barra a Itapuã.',
    weightGrams: 22,
    idealFor: 'Longões na orla, sol forte das 07h às 15h',
    priceCash: 249,
    installmentsCount: 3,
    installmentValue: 89,
    variants: [
      {
        id: 'orla-shield-verde',
        label: 'Branco / Verde Espelhado',
        lensSpec: 'UV400 Polarizada · VLT 12%',
        swatchHex: '#10B981',
        frameHex: '#F8FAFC',
        imageSrc: orlaShieldVerdeImg,
        imageAlt: "Óculos de corrida LA'ELE Orla Shield armação branca com lente verde espelhada",
      },
      {
        id: 'orla-shield-azul',
        label: 'Branco / Azul Celeste Polarizado',
        lensSpec: 'UV400 Polarizada · VLT 11%',
        swatchHex: '#0EA5E9',
        frameHex: '#FFFFFF',
        imageSrc: '/images/orla-shield-azul.jpg',
        imageAlt: "Óculos de corrida LA'ELE Orla Shield armação branca com lente azul polarizada",
      },
      {
        id: 'orla-shield-preto',
        label: 'Preto Matte / Fumaça Polarizada',
        lensSpec: 'UV400 Polarizada · VLT 10%',
        swatchHex: '#1E293B',
        frameHex: '#0F172A',
        imageSrc: '/images/orla-shield-preto.jpg',
        imageAlt: "Óculos de corrida LA'ELE Orla Shield armação preta com lente fumaça polarizada",
      },
    ],
  },
  {
    id: 'farol-fire',
    name: "LA'ELE Farol Fire",
    categoryTag: 'DESEMPENHO CONFIÁVEL',
    filterKey: 'sol-forte',
    lensIndicator: 'Proteção UV400 · Polarizada',
    tagline: 'Lente espelhada de alto contraste que corta o brilho do asfalto e do mar.',
    weightGrams: 23,
    idealFor: 'Treinos de ritmo sob calor intenso e reflexo costeiro',
    priceCash: 269,
    installmentsCount: 3,
    installmentValue: 95,
    variants: [
      {
        id: 'farol-fire-laranja',
        label: 'Branco Solar / Fogo Laranja',
        lensSpec: 'UV400 Polarizada · VLT 14%',
        swatchHex: '#F97316',
        frameHex: '#F8FAFC',
        imageSrc: farolFireLaranjaImg,
        imageAlt: "Óculos de corrida LA'ELE Farol Fire com lente espelhada laranja fogo",
      },
      {
        id: 'farol-fire-rubi',
        label: 'Grafite / Rubi Espelhado',
        lensSpec: 'UV400 Polarizada · VLT 13%',
        swatchHex: '#EF4444',
        frameHex: '#334155',
        imageSrc: '/images/farol-fire-rubi.jpg',
        imageAlt: "Óculos de corrida LA'ELE Farol Fire com lente rubi espelhada",
      },
      {
        id: 'farol-fire-azul',
        label: 'Azul Marinho / Safira Polarizada',
        lensSpec: 'UV400 Polarizada · VLT 11%',
        swatchHex: '#0284C7',
        frameHex: '#0F172A',
        imageSrc: '/images/farol-fire-azul.jpg',
        imageAlt: "Óculos de corrida LA'ELE Farol Fire com lente azul safira",
      },
    ],
  },
  {
    id: 'pituba-aero',
    name: "LA'ELE Pituba Aero",
    categoryTag: 'ALTA VELOCIDADE',
    filterKey: 'alta-velocidade',
    lensIndicator: 'Proteção UV400 · Polarizada',
    tagline: 'Perfil ventilado de 20g com apoio nasal Hidro-Grip para tiros sem balanço.',
    weightGrams: 20,
    idealFor: 'Tiros de velocidade, provas de 5km e 10km na Pituba',
    priceCash: 259,
    installmentsCount: 3,
    installmentValue: 92,
    variants: [
      {
        id: 'pituba-aero-azul',
        label: 'Branco / Azul Polarizado',
        lensSpec: 'UV400 Polarizada · VLT 11%',
        swatchHex: '#0EA5E9',
        frameHex: '#FFFFFF',
        imageSrc: pitubaAeroAzulImg,
        imageAlt: "Óculos de corrida LA'ELE Pituba Aero com lente azul polarizada",
      },
      {
        id: 'pituba-aero-prata',
        label: 'Gelo / Prata Espelhado',
        lensSpec: 'UV400 Polarizada · VLT 15%',
        swatchHex: '#94A3B8',
        frameHex: '#E0F2FE',
        imageSrc: '/images/pituba-aero-prata.jpg',
        imageAlt: "Óculos de corrida LA'ELE Pituba Aero com lente prata espelhada",
      },
      {
        id: 'pituba-aero-ambar',
        label: 'Preto / Âmbar Amanhecer',
        lensSpec: 'UV400 Contraste · VLT 32%',
        swatchHex: '#F59E0B',
        frameHex: '#0F172A',
        imageSrc: '/images/pituba-aero-ambar.jpg',
        imageAlt: "Óculos de corrida LA'ELE Pituba Aero com lente âmbar para amanhecer",
      },
    ],
  },
  {
    id: 'baixa-pace-sport',
    name: "LA'ELE Baixa Pace Sport",
    categoryTag: 'MEUS BAIXA PACE',
    filterKey: 'baixa-pace',
    lensIndicator: 'Proteção UV400',
    tagline: 'Leveza e ajuste confortável do trote leve das 05h30 ao primeiro 10km.',
    weightGrams: 21,
    idealFor: 'Caminhadas rápidas, treinos leves e comunidade Baixa Pace',
    priceCash: 219,
    installmentsCount: 3,
    installmentValue: 79,
    variants: [
      {
        id: 'baixa-pace-sport-celeste',
        label: 'Azul Gelo / Celeste Espelhado',
        lensSpec: 'UV400 · VLT 16%',
        swatchHex: '#38BDF8',
        frameHex: '#E0F2FE',
        imageSrc: baixaPaceSportImg,
        imageAlt: "Óculos de corrida LA'ELE Baixa Pace Sport em azul gelo",
      },
      {
        id: 'baixa-pace-sport-ambar',
        label: 'Branco / Âmbar Suave',
        lensSpec: 'UV400 · VLT 28%',
        swatchHex: '#FBBF24',
        frameHex: '#F8FAFC',
        imageSrc: '/images/baixa-pace-ambar.jpg',
        imageAlt: "Óculos de corrida LA'ELE Baixa Pace Sport branco com lente âmbar",
      },
      {
        id: 'baixa-pace-sport-fumaca',
        label: 'Marinho / Fumaça Clássica',
        lensSpec: 'UV400 · VLT 14%',
        swatchHex: '#475569',
        frameHex: '#0F172A',
        imageSrc: '/images/baixa-pace-fumaca.jpg',
        imageAlt: "Óculos de corrida LA'ELE Baixa Pace Sport marinho com lente fumaça",
      },
    ],
  },
];

export interface EditorialPhotoSlot {
  id: string;
  src: string;
  alt: string;
  aspectLabel: string;
  caption: string;
}

export const EDITORIAL_PHOTOS: Record<string, EditorialPhotoSlot> = {
  heroOrla: {
    id: 'hero-orla',
    src: heroCorridaOrlaImg,
    alt: "Corredores na orla de Salvador ao amanhecer usando óculos LA'ELE",
    aspectLabel: '4:3',
    caption: 'Fotografia principal de corrida na orla de Salvador às 05h30',
  },
  testeUv400: {
    id: 'teste-uv400',
    src: testeUv400RealImg,
    alt: 'Teste real no aparelho medidor digital indicando bloqueio UV400 nas lentes LA’ELE',
    aspectLabel: '4:3',
    caption: 'Foto do leitor digital marcando UV400 na lente LA’ELE',
  },
  lifestyleOrla1: {
    id: 'lifestyle-orla-1',
    src: '/images/lifestyle-orla-1.jpg',
    alt: 'Corredor da comunidade Meus Baixa Pace na orla da Barra',
    aspectLabel: '4:5',
    caption: 'Retrato editorial de treino matinal na orla de Salvador',
  },
  baixaPaceComunidade: {
    id: 'baixa-pace-comunidade',
    src: '/images/baixa-pace-comunidade.jpg',
    alt: 'Grupo de corrida Meus Baixa Pace reunido após treino em Salvador',
    aspectLabel: '4:3',
    caption: 'Comunidade Meus Baixa Pace reunida após o treino na orla',
  },
};

export interface UvLightCondition {
  id: string;
  label: string;
  windowTime: string;
  spot: string;
  vltRange: string;
  summary: string;
}

export const UV_LIGHT_CONDITIONS: UvLightCondition[] = [
  {
    id: 'sol-pleno',
    label: 'Sol Pleno da Orla',
    windowTime: '07h30 – 15h00',
    spot: 'Barra, Ondina & Itapuã',
    vltRange: 'VLT 10% – 14% Polarizada',
    summary:
      'Bloqueio total de raios UVA/UVB até 400nm combinado com filtro polarizado para cortar o reflexo horizontal do mar e do asfalto.',
  },
  {
    id: 'amanhecer',
    label: 'Primeira Luz 05h30',
    windowTime: '05h15 – 07h15',
    spot: 'Pituba, Jardim de Alah & Parque da Cidade',
    vltRange: 'VLT 28% – 32% Contraste',
    summary:
      'Mantém leitura nítida de desníveis, poças e faixas de ciclovia quando o sol começa a subir sobre o oceano.',
  },
  {
    id: 'maresia',
    label: 'Umidade & Maresia',
    windowTime: 'Treinos contínuos',
    spot: 'Orla Atlântica de Salvador',
    vltRange: 'Hidro-Grip + Revestimento',
    summary:
      'Tratamento de superfície que facilita a limpeza do suor salgado sem embaçar a visão periférica em ritmo sustentado.',
  },
];

export interface BaixaPaceStory {
  id: string;
  runner: string;
  title: string;
  route: string;
  telemetry: string;
  modelUsed: string;
  story: string;
  photoSrc: string;
  photoAlt: string;
  photoCaption: string;
}

export const BAIXA_PACE_STORIES: BaixaPaceStory[] = [
  {
    id: 'story-1',
    runner: 'Lucas Pitangueira',
    title: 'Dos primeiros 3km caminhando aos 10km na orla',
    route: 'Farol da Barra → Ondina',
    telemetry: '10,08 km · 6:34 /km · 1h 06min',
    modelUsed: "LA'ELE Baixa Pace Sport",
    story:
      'Comecei sem pressa de baixar tempo. O importante era colocar o tênis, botar os óculos e ir para a rua às 06h antes do calor apertar. Sem balançar no rosto, o foco fica todo na respiração.',
    photoSrc: '/images/lifestyle-orla-1.jpg',
    photoAlt: 'Corredor em treino matinal na orla da Barra em Salvador',
    photoCaption: 'Treino matinal 10km na orla da Barra',
  },
  {
    id: 'story-2',
    runner: 'Mariana & Pelotão Baixa Pace',
    title: 'Mesmas ruas, novos quilômetros na Pituba',
    route: 'Pituba → Jardim de Alah',
    telemetry: '8,40 km · 6:15 /km · 05h45',
    modelUsed: "LA'ELE Orla Shield",
    story:
      'A gente brinca que é dos Baixa Pace porque ninguém fica para trás. Na volta com o sol de frente na orla, a lente verde polarizada salva a vista do começo ao fim do longão.',
    photoSrc: '/images/baixa-pace-comunidade.jpg',
    photoAlt: 'Grupo Meus Baixa Pace reunido na orla da Pituba',
    photoCaption: 'Encontro Meus Baixa Pace na orla da Pituba',
  },
];

export interface NeighborhoodOption {
  id: string;
  name: string;
  zone: string;
  isSalvador: boolean;
  etaLabel: string;
  fee: number;
  cutoffNote: string;
}

export const SALVADOR_NEIGHBORHOODS: NeighborhoodOption[] = [
  {
    id: 'barra',
    name: 'Barra',
    zone: 'Orla Sul · Salvador',
    isSalvador: true,
    etaLabel: 'Hoje em até 2h30',
    fee: 0,
    cutoffNote: 'Entrega expressa grátis para pedidos confirmados até 16h.',
  },
  {
    id: 'ondina',
    name: 'Ondina',
    zone: 'Orla Sul · Salvador',
    isSalvador: true,
    etaLabel: 'Hoje em até 2h30',
    fee: 0,
    cutoffNote: 'Entrega expressa grátis no mesmo dia.',
  },
  {
    id: 'rio-vermelho',
    name: 'Rio Vermelho',
    zone: 'Orla Sul · Salvador',
    isSalvador: true,
    etaLabel: 'Hoje em até 3h',
    fee: 0,
    cutoffNote: 'Entrega rápida antes do seu treino vespertino.',
  },
  {
    id: 'graca',
    name: 'Graça / Vitória / Campo Grande',
    zone: 'Centro-Sul · Salvador',
    isSalvador: true,
    etaLabel: 'Hoje em até 3h',
    fee: 8,
    cutoffNote: 'Rota direta de motoboy saindo da Barra.',
  },
  {
    id: 'pituba',
    name: 'Pituba',
    zone: 'Orla Central · Salvador',
    isSalvador: true,
    etaLabel: 'Hoje em até 3h',
    fee: 0,
    cutoffNote: 'Ponto de apoio próximo ao Parque da Cidade.',
  },
  {
    id: 'itaigara',
    name: 'Itaigara / Caminho das Árvores',
    zone: 'Miolo Central · Salvador',
    isSalvador: true,
    etaLabel: 'Hoje em até 3h30',
    fee: 8,
    cutoffNote: 'Entrega comercial ou residencial no mesmo dia.',
  },
  {
    id: 'imbui',
    name: 'Imbuí / Boca do Rio',
    zone: 'Orla Norte · Salvador',
    isSalvador: true,
    etaLabel: 'Hoje até 18h30 ou amanhã 09h',
    fee: 10,
    cutoffNote: 'Duas janelas diárias de saída para a Paralela e Orla.',
  },
  {
    id: 'brotas',
    name: 'Brotas / Horto Florestal',
    zone: 'Central · Salvador',
    isSalvador: true,
    etaLabel: 'Hoje em até 3h30',
    fee: 10,
    cutoffNote: 'Entrega direta em portaria ou endereço comercial.',
  },
  {
    id: 'itapua',
    name: 'Itapuã / Piatã / Jaguaribe',
    zone: 'Orla Norte · Salvador',
    isSalvador: true,
    etaLabel: 'Hoje (rota 16h) ou próximo dia útil',
    fee: 12,
    cutoffNote: 'Rota dedicada para corredores da orla norte.',
  },
  {
    id: 'stella-maris',
    name: 'Stella Maris / Praia do Flamengo',
    zone: 'Extremo Orla Norte · Salvador',
    isSalvador: true,
    etaLabel: 'Próximo dia útil até 12h',
    fee: 14,
    cutoffNote: 'Entrega agendada na janela matinal.',
  },
  {
    id: 'fora-lauro',
    name: 'Vilas do Atlântico / Lauro de Freitas',
    zone: 'Região Metropolitana (Fora de Salvador)',
    isSalvador: false,
    etaLabel: 'Indisponível para entrega direta',
    fee: 0,
    cutoffNote: 'Atualmente realizamos entregas EXCLUSIVAMENTE dentro de Salvador - BA.',
  },
  {
    id: 'fora-outro',
    name: 'Outra cidade ou Estado',
    zone: 'Fora de Salvador - BA',
    isSalvador: false,
    etaLabel: 'Indisponível no momento',
    fee: 0,
    cutoffNote: 'Operação local dedicada exclusivamente aos bairros de Salvador - BA.',
  },
];

export const WHATSAPP_NUMBER = '5571981381311';
export const WHATSAPP_DISPLAY = '(71) 98138-1311';
export const INSTAGRAM_HANDLE = '@laeleoculos';
export const INSTAGRAM_URL = 'https://www.instagram.com/laeleoculos/';

export interface InstagramPostEntry {
  id: string;
  indexLabel: string;
  formatLabel: string;
  title: string;
  postUrl: string;
  embedUrl: string;
}

export const INSTAGRAM_LATEST_POSTS: InstagramPostEntry[] = [
  {
    id: 'post-df90',
    indexLabel: 'POST 01',
    formatLabel: 'Carrossel',
    title: "Postagem recente de @laeleoculos no Instagram (Df90_wBm5e-)",
    postUrl: 'https://www.instagram.com/p/Df90_wBm5e-/?img_index=1',
    embedUrl: 'https://www.instagram.com/p/Df90_wBm5e-/embed/',
  },
  {
    id: 'post-ddby',
    indexLabel: 'POST 02',
    formatLabel: 'Feed Oficial',
    title: "Postagem recente de @laeleoculos no Instagram (DdbYH3Qx1KK)",
    postUrl: 'https://www.instagram.com/p/DdbYH3Qx1KK/',
    embedUrl: 'https://www.instagram.com/p/DdbYH3Qx1KK/embed/',
  },
  {
    id: 'post-dg5x',
    indexLabel: 'POST 03',
    formatLabel: 'Feed Oficial',
    title: "Postagem recente de @laeleoculos no Instagram (Dg5xPQwT_0V)",
    postUrl: 'https://www.instagram.com/p/Dg5xPQwT_0V/',
    embedUrl: 'https://www.instagram.com/p/Dg5xPQwT_0V/embed/',
  },
];

