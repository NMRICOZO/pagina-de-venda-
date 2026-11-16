import heroKitMockup from '../assets/images/hero_kit_mockup_1794771347342.jpg';
import kitCoverArt from '../assets/images/kit_cover_art_1794771344394.jpg';
import vslCoverClassroom from '../assets/images/vsl_cover_classroom_1794771285846.jpg';

import charPapaiNoel from '../assets/images/char_papai_noel_1794771286740.jpg';
import charRena from '../assets/images/char_rena_1794771286104.jpg';
import charBonecoNeve from '../assets/images/char_boneco_neve_1794771286288.jpg';
import charDuende from '../assets/images/char_duende_1794771346981.jpg';
import charBiscoitoGengibre from '../assets/images/char_biscoito_gengibre_1794771347973.jpg';
import charPinguim from '../assets/images/char_pinguim_1794771348177.jpg';

import matPainelNatal from '../assets/images/mat_painel_natal_1794771288376.jpg';
import matDecoracaoPorta from '../assets/images/mat_decoracao_porta_1794771347839.jpg';
import matPersonagensRecortaveis from '../assets/images/mat_personagens_recortaveis_1794771345819.jpg';
import matLetrasDecorativas from '../assets/images/mat_letras_decorativas_1794771291974.jpg';
import matCenarioFotografico from '../assets/images/mat_cenario_fotografico_1794771292788.jpg';
import matAtividadesPedagogicas from '../assets/images/mat_atividades_pedagogicas_1794771290001.jpg';
import matDesenhosColorir from '../assets/images/mat_desenhos_colorir_1794771350035.jpg';
import matGuiaMontagem from '../assets/images/mat_guia_montagem_1794771293401.jpg';

export const CHECKOUT_URL = 'https://pagseguropix.org/c/oferta-principal-natal-r2490';
export const PRODUCT_NAME = 'Kit Natal Encantado na Escola';
export const PRODUCT_PRICE = 'R$ 24,90';

/**
 * Adicione aqui a URL da VSL (YouTube, Vimeo ou arquivo MP4) quando estiver pronta.
 * Enquanto permanecer null, a página exibirá o player reservado com capa natalina.
 */
export const VSL_VIDEO_URL: string | null = null;

export const KIT_ASSETS = {
  heroMockup: heroKitMockup,
  coverArt: kitCoverArt,
  vslCover: vslCoverClassroom,
};

export interface CharacterItem {
  id: string;
  name: string;
  subtitle: string;
  image: string;
}

export const OFFICIAL_CHARACTERS: CharacterItem[] = [
  {
    id: 'papai-noel',
    name: 'Papai Noel',
    subtitle: 'Acolhedor e alegre para o painel e a porta',
    image: charPapaiNoel,
  },
  {
    id: 'rena',
    name: 'Rena',
    subtitle: 'Simpática companheira para decorações e jogos',
    image: charRena,
  },
  {
    id: 'boneco-de-neve',
    name: 'Boneco de Neve',
    subtitle: 'Divertido e expressivo para murais e recortes',
    image: charBonecoNeve,
  },
  {
    id: 'duende',
    name: 'Duende',
    subtitle: 'Ajudante natalino cheio de charme para a turma',
    image: charDuende,
  },
  {
    id: 'biscoito-de-gengibre',
    name: 'Biscoito de Gengibre',
    subtitle: 'Doce detalhe para cantinhos e atividades',
    image: charBiscoitoGengibre,
  },
  {
    id: 'pinguim',
    name: 'Pinguim',
    subtitle: 'Querido pelas crianças para colorir e montar',
    image: charPinguim,
  },
];

export interface MaterialCategoryCard {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  category: 'Decoração' | 'Atividades' | 'Organização';
}

export const KIT_CATEGORIES: MaterialCategoryCard[] = [
  {
    id: 'painel-natalino',
    number: '01',
    title: 'Painel natalino',
    description:
      'Conjunto ilustrado para montar o mural principal da sala de aula com harmonia e destaque visual.',
    image: matPainelNatal,
    category: 'Decoração',
  },
  {
    id: 'personagens-natalinos',
    number: '02',
    title: 'Personagens natalinos',
    description:
      'Os seis personagens oficiais do Kit prontos para imprimir, recortar e aplicar em diferentes espaços.',
    image: matPersonagensRecortaveis,
    category: 'Decoração',
  },
  {
    id: 'elementos-decorativos',
    number: '03',
    title: 'Elementos decorativos',
    description:
      'Peças festivas para enfeitar a porta da sala, cantinhos e murais escolares com praticidade.',
    image: matDecoracaoPorta,
    category: 'Decoração',
  },
  {
    id: 'letras-e-cartazes',
    number: '04',
    title: 'Letras e cartazes',
    description:
      'Letras temáticas de Feliz Natal e faixas decorativas para destacar a parede ou a entrada da turma.',
    image: matLetrasDecorativas,
    category: 'Decoração',
  },
  {
    id: 'atividades-pedagogicas',
    number: '05',
    title: 'Atividades pedagógicas',
    description:
      'Propostas temáticas desenvolvidas para acompanhar momentos lúdicos na Educação Infantil.',
    image: matAtividadesPedagogicas,
    category: 'Atividades',
  },
  {
    id: 'desenhos-para-colorir',
    number: '06',
    title: 'Desenhos para colorir',
    description:
      'Ilustrações natalinas com traços definidos para as crianças soltarem a criatividade com lápis e giz.',
    image: matDesenhosColorir,
    category: 'Atividades',
  },
  {
    id: 'materiais-complementares',
    number: '07',
    title: 'Materiais complementares',
    description:
      'Moldura e itens de cenário fotográfico para preparar um cantinho especial de fotos com a turma.',
    image: matCenarioFotografico,
    category: 'Decoração',
  },
  {
    id: 'guia-impressao-montagem',
    number: '08',
    title: 'Guia de impressão e montagem',
    description:
      'Orientações visuais simples para auxiliar na escolha das páginas, impressão e organização do Kit.',
    image: matGuiaMontagem,
    category: 'Organização',
  },
];

export interface InsidePagePreview {
  id: string;
  pageLabel: string;
  title: string;
  caption: string;
  image: string;
  category: 'Decoração' | 'Atividades' | 'Organização';
}

export const INSIDE_PAGES_PREVIEWS: InsidePagePreview[] = [
  {
    id: 'page-painel',
    pageLabel: 'Prévia 01',
    title: 'Painel Principal de Natal',
    caption: 'Peças em alta definição para compor o mural central da sala.',
    image: matPainelNatal,
    category: 'Decoração',
  },
  {
    id: 'page-porta',
    pageLabel: 'Prévia 02',
    title: 'Decoração de Portas',
    caption: 'Moldes natalinos para receber as crianças logo na entrada.',
    image: matDecoracaoPorta,
    category: 'Decoração',
  },
  {
    id: 'page-recortaveis',
    pageLabel: 'Prévia 03',
    title: 'Folhas de Personagens Recortáveis',
    caption: 'Papai Noel, Rena, Boneco de Neve, Duende, Biscoito e Pinguim.',
    image: matPersonagensRecortaveis,
    category: 'Decoração',
  },
  {
    id: 'page-letras',
    pageLabel: 'Prévia 04',
    title: 'Letras Decorativas Feliz Natal',
    caption: 'Letras temáticas e bandeirolas prontas para recortar e pendurar.',
    image: matLetrasDecorativas,
    category: 'Decoração',
  },
  {
    id: 'page-cenario',
    pageLabel: 'Prévia 05',
    title: 'Cenário Fotográfico Escolar',
    caption: 'Elementos para montar um cantinho especial de registros com a turma.',
    image: matCenarioFotografico,
    category: 'Decoração',
  },
  {
    id: 'page-atividades',
    pageLabel: 'Prévia 06',
    title: 'Atividades Pedagógicas Ilustradas',
    caption: 'Folhas com associação visual, contagem e coordenação motora.',
    image: matAtividadesPedagogicas,
    category: 'Atividades',
  },
  {
    id: 'page-colorir',
    pageLabel: 'Prévia 07',
    title: 'Desenhos para Colorir',
    caption: 'Traços limpos e divertidos para crianças da Educação Infantil.',
    image: matDesenhosColorir,
    category: 'Atividades',
  },
  {
    id: 'page-guia',
    pageLabel: 'Prévia 08',
    title: 'Guia de Impressão e Montagem',
    caption: 'Instruções práticas para imprimir e montar sem complicação.',
    image: matGuiaMontagem,
    category: 'Organização',
  },
];

export interface ProblemSituation {
  id: string;
  title: string;
  description: string;
  iconName: 'palette' | 'book' | 'folder' | 'sparkles';
}

export const PROBLEM_SITUATIONS: ProblemSituation[] = [
  {
    id: 'decoracao-sala',
    title: 'Pensar na decoração da sala',
    description:
      'Escolher cores, desenhar moldes e adaptar tamanhos para o painel e a porta sem gastar dias planejando.',
    iconName: 'palette',
  },
  {
    id: 'atividades-tematicas',
    title: 'Preparar atividades temáticas',
    description:
      'Encontrar propostas adequadas para a Educação Infantil que dialoguem com o tema natalino de forma lúdica.',
    iconName: 'book',
  },
  {
    id: 'organizar-materiais',
    title: 'Organizar materiais para as crianças',
    description:
      'Reunir arquivos compatíveis entre si em vez de garimpar referências soltas pela internet.',
    iconName: 'folder',
  },
  {
    id: 'ambiente-especial',
    title: 'Criar um ambiente especial para o Natal',
    description:
      'Deixar cada cantinho da escola acolhedor e bonito para encantar as crianças nesta época.',
    iconName: 'sparkles',
  },
];

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: 'clock' | 'layers' | 'printer' | 'bookOpen' | 'home' | 'sliders';
}

export const KIT_BENEFITS: BenefitItem[] = [
  {
    id: 'economize-tempo',
    title: 'Economize tempo na preparação da decoração',
    description:
      'Em vez de desenhar ou procurar moldes soltos, você parte de um material já ilustrado e organizado.',
    iconName: 'clock',
  },
  {
    id: 'materiais-organizados',
    title: 'Tenha materiais natalinos organizados',
    description:
      'Decoração, personagens, atividades e guia reunidos em um único conjunto com visual harmônico.',
    iconName: 'layers',
  },
  {
    id: 'escolha-imprimir',
    title: 'Escolha o que deseja imprimir',
    description:
      'Por estar em PDF, você seleciona exatamente as páginas e quantidades que precisa para a sua sala.',
    iconName: 'printer',
  },
  {
    id: 'prepare-atividades',
    title: 'Prepare atividades para as crianças',
    description:
      'Conte com atividades pedagógicas e desenhos para colorir alinhados aos mesmos personagens da decoração.',
    iconName: 'bookOpen',
  },
  {
    id: 'ambiente-alegre',
    title: 'Crie um ambiente mais alegre e acolhedor',
    description:
      'Transforme painel, porta e cantinho de fotos em um espaço convidativo e no clima do Natal.',
    iconName: 'home',
  },
  {
    id: 'necessidade-turma',
    title: 'Utilize os materiais de acordo com a necessidade da turma',
    description:
      'Adapte a aplicação dos elementos decorativos e das folhas conforme a rotina e a faixa etária das crianças.',
    iconName: 'sliders',
  },
];

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
  iconName: 'shopping' | 'file' | 'printer' | 'scissors';
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Adquira o Kit e receba acesso ao material.',
    description:
      'Finalize seu pedido pelo botão de compra e receba as instruções de acesso após a confirmação do pagamento.',
    iconName: 'shopping',
  },
  {
    number: '02',
    title: 'Abra o arquivo digital em PDF.',
    description:
      'Acesse o material no celular, tablet ou computador usando qualquer leitor de PDF padrão, sem programas especiais.',
    iconName: 'file',
  },
  {
    number: '03',
    title: 'Escolha as páginas que deseja utilizar e imprima.',
    description:
      'Selecione o painel, a porta, os personagens ou as atividades que preferir e imprima conforme a sua turma.',
    iconName: 'printer',
  },
  {
    number: '04',
    title: 'Recorte, monte e prepare sua decoração.',
    description:
      'Use o guia de montagem como apoio para recortar, organizar os elementos e deixar a sala pronta para o Natal.',
    iconName: 'scissors',
  },
];

export interface ClassroomApplication {
  id: string;
  title: string;
  spaceLabel: string;
  description: string;
  image: string;
}

export const CLASSROOM_APPLICATIONS: ClassroomApplication[] = [
  {
    id: 'mural-sala',
    title: 'Mural principal da sala de aula',
    spaceLabel: 'Parede & Mural',
    description:
      'Exemplo ilustrativo de aplicação do painel natalino combinado com os personagens recortáveis e elementos de Natal.',
    image: matPainelNatal,
  },
  {
    id: 'porta-entrada',
    title: 'Porta de boas-vindas para as crianças',
    spaceLabel: 'Entrada da Sala',
    description:
      'Exemplo ilustrativo de decoração de porta com recortes festivos que criam um clima acolhedor na chegada da turma.',
    image: matDecoracaoPorta,
  },
  {
    id: 'cantinho-fotos',
    title: 'Cantinho fotográfico para registros',
    spaceLabel: 'Espaço de Fotos',
    description:
      'Exemplo ilustrativo de cenário montado na sala para registrar lembranças especiais com as crianças.',
    image: matCenarioFotografico,
  },
  {
    id: 'mesa-atividades',
    title: 'Mesa preparada para atividades natalinas',
    spaceLabel: 'Momento das Atividades',
    description:
      'Exemplo ilustrativo da sala ambientada com as folhas pedagógicas e desenhos para colorir prontos sobre a mesa.',
    image: vslCoverClassroom,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'como-recebo',
    question: 'Como recebo o Kit depois da compra?',
    answer:
      'Após a confirmação do pagamento, você receberá as instruções de acesso para baixar o seu material digital em PDF.',
  },
  {
    id: 'digital-ou-fisico',
    question: 'O material é digital ou físico?',
    answer:
      'O Kit Natal Encantado na Escola é um produto 100% digital em formato PDF. Nenhum material físico é enviado pelos Correios.',
  },
  {
    id: 'preciso-imprimir',
    question: 'Preciso imprimir o material?',
    answer:
      'Sim. Os arquivos em PDF foram preparados justamente para serem impressos, recortados e montados na preparação da sua decoração e das atividades.',
  },
  {
    id: 'escolher-paginas',
    question: 'Posso escolher quais páginas imprimir?',
    answer:
      'Sim. Você pode visualizar o PDF completo e imprimir apenas as páginas e os itens que desejar utilizar com a sua turma.',
  },
  {
    id: 'usar-sala',
    question: 'O material pode ser utilizado em sala de aula?',
    answer:
      'Sim. O Kit foi desenvolvido especialmente para professoras e educadoras utilizarem em sala de aula e em atividades natalinas na Educação Infantil.',
  },
  {
    id: 'programa-especial',
    question: 'Preciso de algum programa especial para abrir o PDF?',
    answer:
      'Não. Você consegue abrir e imprimir o arquivo usando o próprio navegador ou qualquer leitor de PDF gratuito no computador ou celular.',
  },
  {
    id: 'imprimir-novamente',
    question: 'Posso imprimir novamente quando precisar?',
    answer:
      'Sim. Depois de baixar o arquivo PDF para o seu dispositivo, você pode reimprimir as páginas sempre que precisar para preparar suas atividades e decorações.',
  },
];
