export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  summary: string;
  contentHtml: string;
  tags: string[];
  faq?: { question: string; answer: string }[];
}

export const BLOG_POSTS: Record<string, BlogPost> = {
  "como-escolher-seu-novo-celular-em-curitiba": {
    slug: "como-escolher-seu-novo-celular-em-curitiba",
    title: "Como Escolher Seu Novo Celular em Curitiba: Guia Prático 2026",
    metaDescription: "Aprenda a escolher o smartphone ideal com base no seu uso diário, bateria, câmera e orçamento na SUNCELL Curitiba.",
    category: "Guias de Compra",
    date: "26 de Julho de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "5 min de leitura",
    image: "https://www.xiaomishopcell.com/images/suncell-assistencia-banner.webp",
    summary: "Buscando um novo smartphone em Curitiba? Confira nossas dicas fundamentais sobre autonomia de bateria, telas fluidas, câmeras e garantia presencial.",
    tags: ["Guia de Compras", "Celular Curitiba", "SUNCELL", "Sítio Cercado"],
    contentHtml: `
      <h2>O que considerar antes de comprar um celular novo?</h2>
      <p>Comprar um novo smartphone é uma decisão importante. Para garantir que você escolha o modelo certo para sua rotina em Curitiba, vale observar os seguintes fatores:</p>
      
      <h3>1. Bateria e Velocidade de Carregamento</h3>
      <p>Se você passa o dia fora de casa, opte por aparelhos com baterias de 5.000mAh ou superiores e carregadores rápidos que garantam recargas em poucos minutos.</p>

      <h3>2. Desempenho e Armazenamento</h3>
      <p>Para navegação diária sem travamentos, priorize smartphones com ao menos 128GB a 256GB de espaço interno e 8GB de memória RAM.</p>

      <h3>3. Garantia Local e Suporte Físico</h3>
      <p>Comprar em uma loja física estabelecida no Centro de Curitiba com 12 meses de garantia local traz a segurança de que qualquer dúvida será resolvida presencialmente.</p>
    `
  },
  "vantagens-de-comprar-celular-em-loja-fisica-em-curitiba": {
    slug: "vantagens-de-comprar-celular-em-loja-fisica-em-curitiba",
    title: "Vantagens de Comprar Celular em Loja Física com Garantia Local em Curitiba",
    metaDescription: "Descubra os benefícios de comprar seu smartphone em loja física com garantia de 12 meses no Centro de Curitiba e entrega via motoboy.",
    category: "Dicas de Compra",
    date: "20 de Julho de 2026",
    author: "Gerência SUNCELL",
    readTime: "4 min de leitura",
    image: "https://www.xiaomishopcell.com/images/suncell-assistencia-banner.webp",
    summary: "Comprar localmente em Curitiba garante que você receba um aparelho 100% original, com atendimento humano e suporte presencial garantido.",
    tags: ["Loja Física", "Garantia Local", "Curitiba", "Segurança"],
    contentHtml: `
      <h2>Por que escolher uma loja física em Curitiba?</h2>
      <p>Comprar seu celular diretamente com a <strong>SUNCELL Curitiba</strong> oferece vantagens imbatíveis em relação a compras online genéricas:</p>

      <ul>
        <li><strong>Sem espera:</strong> Retire no mesmo dia no Centro de Curitiba ou receba em poucas horas via motoboy no Sítio Cercado e demais bairros.</li>
        <li><strong>Inspeção presencial:</strong> Você confere a embalagem lacrada antes do pagamento.</li>
        <li><strong>Garantia de 12 meses:</strong> Suporte dedicado presencial direto na nossa loja física.</li>
      </ul>
    `
  },
  "onde-comprar-celular-em-curitiba": {
    slug: "onde-comprar-celular-em-curitiba",
    title: "Onde Comprar Celular em Curitiba com Garantia e Segurança?",
    metaDescription: "Confira o melhor lugar para comprar celular em Curitiba. Loja física no Centro, entrega rápida no Sítio Cercado, parcelamento até 12x e garantia local.",
    category: "Lojas e Serviços",
    date: "15 de Julho de 2026",
    author: "Equipe SUNCELL",
    readTime: "4 min de leitura",
    image: "https://www.xiaomishopcell.com/images/suncell-assistencia-banner.webp",
    summary: "Encontrar uma loja séria de smartphones em Curitiba faz toda a diferença para o seu bolso e sua tranquilidade. Conheça a história e diferenciais da SUNCELL.",
    tags: ["Onde Comprar", "Loja de Celular Curitiba", "Sítio Cercado"],
    contentHtml: `
      <h2>Sua Melhor Opção para Comprar Smartphones em Curitiba</h2>
      <p>Com mais de 8 anos de história e pontuação máxima 5.0 com mais de 3.800 avaliações de clientes no Google, a <strong>SUNCELL Curitiba</strong> se consolidou como referência no atendimento a moradores do Sítio Cercado, Centro e Região Metropolitana.</p>
    `
  },
  "troca-de-tela-de-celular-em-curitiba": {
    slug: "troca-de-tela-de-celular-em-curitiba",
    title: "Troca de Tela de Celular em Curitiba: Quando Trocar e Como Funciona",
    metaDescription: "Tela quebrada, trincada ou sem imagem em Curitiba? Veja quando a troca de tela resolve, o que avaliar antes e onde fazer com diagnóstico gratuito na SUNCELL, no Guaíra e no Alto Boqueirão.",
    category: "Assistência Técnica",
    date: "13 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-troca-de-tela-curitiba.svg",
    summary: "Guia completo sobre troca de tela de celular em Curitiba: sinais de que a tela precisa ser trocada, diferença entre vidro, display e touch, cuidados antes do reparo e atendimento nas duas lojas SUNCELL dentro do Mercado Goes.",
    tags: ["Troca de Tela", "Tela Quebrada", "Assistência Técnica Curitiba", "Conserto de Celular"],
    faq: [
      { question: "Onde fazer troca de tela de celular em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. O atendimento é de segunda a sábado, das 9h às 19h." },
      { question: "Preciso trocar a tela inteira se só o vidro trincou?", answer: "Depende do modelo e do dano. Em muitos aparelhos o vidro, o display e o touch formam um conjunto único, e a troca é do módulo completo. No diagnóstico gratuito a equipe avalia se a imagem e o toque estão íntegros antes de indicar a melhor solução para o seu aparelho." },
      { question: "A troca de tela apaga meus dados?", answer: "A troca de tela, por si só, não apaga fotos, conversas e aplicativos. Mesmo assim, recomendamos manter o backup em dia antes de qualquer reparo, como precaução para imprevistos." },
      { question: "Vocês atendem iPhone, Xiaomi e Samsung?", answer: "Sim. A SUNCELL faz assistência técnica em aparelhos das principais marcas, incluindo iPhone, Xiaomi, Samsung, Motorola e Realme. Confirme o modelo pelo WhatsApp antes de sair de casa." },
      { question: "O orçamento da troca de tela é gratuito?", answer: "Sim, o diagnóstico é gratuito nas duas unidades. Você recebe a avaliação do aparelho e só autoriza o reparo depois de conhecer as condições e a garantia do serviço." }
    ],
    contentHtml: `
      <h2>Tela quebrada em Curitiba: o que fazer primeiro</h2>
      <p>Uma queda, uma batida na quina da mesa ou o celular espremido no bolso: a <strong>tela quebrada</strong> é o reparo mais procurado em assistência técnica de celular em Curitiba. Antes de decidir, vale entender o que exatamente quebrou, porque isso muda a solução. A tela do smartphone reúne três funções: o <strong>vidro</strong> de proteção, o <strong>display</strong>, que forma a imagem, e o <strong>touch</strong>, que reconhece o toque dos dedos. Em muitos modelos atuais essas camadas são coladas em um módulo único, e a troca é feita do conjunto completo.</p>
      <p>Se o aparelho ainda liga, a primeira providência é proteger os dedos e o próprio celular: evite pressionar a área trincada, não tente colar o vidro com fita por cima da imagem e, se possível, faça backup das fotos e conversas. Vidro solto pode cortar, e trincas tendem a aumentar com o uso, o calor e novas batidas.</p>
      <h2>Sinais de que a troca de tela é o reparo certo</h2>
      <ul>
        <li><strong>Vidro trincado ou estilhaçado</strong>, mesmo com imagem e toque funcionando: o risco é o dano avançar e atingir o display.</li>
        <li><strong>Manchas pretas, listras ou áreas sem imagem</strong>: indicam dano no display, que não se resolve só com vidro novo.</li>
        <li><strong>Touch falhando ou tocando sozinho</strong>: o sensor de toque foi atingido e o módulo precisa ser avaliado.</li>
        <li><strong>Tela piscando, esverdeada ou com brilho irregular</strong> depois de uma queda: pode ser display ou conector, e o diagnóstico separa uma causa da outra.</li>
        <li><strong>Aparelho liga, vibra e recebe chamadas, mas a tela fica preta</strong>: clássico sinal de display danificado.</li>
      </ul>
      <h2>Como funciona a troca de tela na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o atendimento começa com <strong>diagnóstico gratuito</strong>: a equipe testa imagem, toque, brilho e sensores, confere se há dano além da tela, como carcaça torta ou bateria estufada, e só então apresenta o orçamento. Você autoriza o reparo conhecendo as condições e a garantia do serviço, sem surpresa.</p>
      <p>Atendemos as principais marcas, incluindo <strong>iPhone, Xiaomi, Samsung, Motorola e Realme</strong>. Como cada modelo usa um módulo específico, o ideal é chamar no WhatsApp informando o modelo exato do aparelho antes de sair de casa: assim a loja confirma a disponibilidade da peça e você não perde a viagem.</p>
      <h2>Onde ficam as lojas: no Guaíra e no Alto Boqueirão</h2>
      <p>São duas unidades dentro do <strong>Mercado Goes</strong>, em Curitiba, de segunda a sábado, das 9h às 19h. A unidade <strong>Guaíra</strong> fica na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, com acesso rápido para quem vem do Centro, no Água Verde, no Portão e no Batel. A unidade <strong>Alto Boqueirão</strong> fica na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, prática para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e na região sul da cidade.</p>
      <p>Moradores de cidades da Região Metropolitana, como São José dos Pinhais, Pinhais, Colombo e Araucária, também são atendidos nas duas lojas. Confira as páginas de atendimento por bairro e cidade aqui no site para ver a unidade mais prática para o seu trajeto.</p>
      <h2>Cuidados depois da troca de tela</h2>
      <p>Com a tela nova instalada e testada, vale proteger o investimento: película de vidro aplicada corretamente e uma capinha com bordas elevadas reduzem muito o risco de repetir o reparo. Na própria loja você encontra acessórios e a aplicação da película na hora. E se o problema do seu aparelho não for a tela, a equipe também avalia bateria, conector de carga, câmera e placa no mesmo diagnóstico.</p>
      <p>Chame a SUNCELL no WhatsApp, informe o modelo do celular e conte o que aconteceu com a tela. A gente orienta você sobre a melhor unidade e os próximos passos para deixar o aparelho como novo.</p>
    `
  },
  "troca-de-bateria-de-celular-em-curitiba": {
    slug: "troca-de-bateria-de-celular-em-curitiba",
    title: "Troca de Bateria de Celular em Curitiba: Sinais de Que Chegou a Hora",
    metaDescription: "Celular descarregando rápido, desligando sozinho ou com a bateria estufada em Curitiba? Veja os sinais, os riscos e como funciona a troca de bateria com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "13 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-troca-de-bateria-curitiba.svg",
    summary: "Guia completo sobre troca de bateria de celular em Curitiba: como reconhecer bateria viciada ou estufada, por que não adiar o reparo, o que é avaliado no diagnóstico e onde trocar nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Troca de Bateria", "Bateria Viciada", "Assistência Técnica Curitiba", "Conserto de Celular"],
    faq: [
      { question: "Onde trocar a bateria do celular em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h." },
      { question: "Bateria estufada é perigosa?", answer: "Sim. Bateria estufada indica degradação interna e deve ser substituída o quanto antes. Evite pressionar o aparelho, não tente furar ou apertar a bateria e procure a assistência para a troca segura." },
      { question: "Trocar a bateria resolve o celular que desliga sozinho?", answer: "Na maioria dos casos de desligamento com carga aparente, sim: a bateria desgastada não sustenta a tensão sob uso. No diagnóstico gratuito a equipe confirma se a causa é a bateria ou outro componente, como o conector de carga ou a placa." },
      { question: "Vocês trocam bateria de iPhone, Xiaomi e Samsung?", answer: "Sim, atendemos as principais marcas, incluindo iPhone, Xiaomi, Samsung, Motorola e Realme. Informe o modelo exato pelo WhatsApp para a loja confirmar a disponibilidade da bateria." },
      { question: "A troca de bateria apaga meus dados?", answer: "Não. A substituição da bateria não apaga fotos, conversas e aplicativos. Ainda assim, manter o backup atualizado é sempre recomendado antes de qualquer reparo." }
    ],
    contentHtml: `
      <h2>Bateria viciada: o problema silencioso do celular</h2>
      <p>Nem todo defeito de celular aparece de uma vez. A <strong>bateria desgastada</strong> vai dando sinais aos poucos: o aparelho que antes durava o dia inteiro passa a pedir tomada no meio da tarde, a porcentagem pula de 30% para 5% em minutos e, em casos mais avançados, o celular desliga sozinho mesmo mostrando carga. Em Curitiba, a <strong>troca de bateria</strong> é um dos reparos mais procurados justamente porque devolve a autonomia original sem precisar trocar de aparelho.</p>
      <h2>Sinais de que a bateria precisa ser trocada</h2>
      <ul>
        <li><strong>Autonomia muito menor</strong> do que quando o aparelho era novo, mesmo com pouco uso.</li>
        <li><strong>Desligamentos inesperados</strong> ao abrir câmera, jogos ou aplicativos pesados.</li>
        <li><strong>Porcentagem instável</strong>, que sobe e desce sem lógica ou trava em um número.</li>
        <li><strong>Aparelho esquentando</strong> durante o carregamento ou em tarefas simples.</li>
        <li><strong>Tampa traseira ou tela levantando</strong>: sinal clássico de <strong>bateria estufada</strong>, que pede troca imediata.</li>
        <li><strong>Carregamento lento demais</strong> ou que só funciona com o cabo em certa posição, o que também pode envolver o conector de carga.</li>
      </ul>
      <h2>Bateria estufada: não adie</h2>
      <p>Se a traseira do celular está estufada, a tela descolando ou o aparelho balança sobre a mesa, trate como prioridade. A bateria inchada pressiona os componentes internos, pode danificar a tela e representa risco. Não aperte, não fure e não tente remover por conta própria: leve o aparelho para avaliação e troca segura em assistência técnica.</p>
      <h2>Como funciona a troca de bateria na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, tudo começa com <strong>diagnóstico gratuito</strong>. A equipe avalia a saúde da bateria, testa o carregamento, confere o conector de carga e descarta outras causas, como consumo anormal de aplicativos ou defeito de placa. Com o diagnóstico fechado, você recebe o orçamento e as condições de garantia antes de autorizar o serviço.</p>
      <p>Atendemos <strong>iPhone, Xiaomi, Samsung, Motorola, Realme</strong> e outras marcas. Cada modelo usa uma bateria específica, então chame no WhatsApp informando o modelo exato do aparelho para confirmarmos a disponibilidade antes da sua visita.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, ideal para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, prático para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Veja aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu caminho.</p>
      <h2>Depois da troca: hábitos que prolongam a bateria nova</h2>
      <p>Use carregadores de qualidade, evite deixar o celular no calor, como dentro do carro no sol, e não se preocupe em descarregar até zero: as baterias atuais preferem cargas parciais ao longo do dia. Se notar qualquer comportamento estranho após o reparo, volte à loja: o serviço tem garantia e a equipe reavalia o aparelho.</p>
      <p>Seu celular não aguenta mais o dia? Chame a SUNCELL no WhatsApp, conte os sintomas e informe o modelo. A gente orienta você e agenda o melhor caminho para recuperar a autonomia do aparelho.</p>
    `
  },
  "conserto-de-iphone-em-curitiba": {
    slug: "conserto-de-iphone-em-curitiba",
    title: "Conserto de iPhone em Curitiba: Tela, Bateria, Câmera e Placa",
    metaDescription: "Seu iPhone quebrou em Curitiba? Veja os reparos mais procurados, quando vale consertar e onde fazer com diagnóstico gratuito na SUNCELL, no Guaíra e no Alto Boqueirão.",
    category: "Assistência Técnica",
    date: "14 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-conserto-de-iphone-curitiba.svg",
    summary: "Guia completo sobre conserto de iPhone em Curitiba: troca de tela e bateria, câmera, conector de carga, Face ID e placa, como funciona o diagnóstico gratuito e onde ficam as duas lojas SUNCELL dentro do Mercado Goes.",
    tags: ["Conserto de iPhone", "Assistência iPhone Curitiba", "Troca de Tela iPhone", "Bateria iPhone"],
    faq: [
      { question: "Onde consertar iPhone em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Quais reparos de iPhone a SUNCELL faz?", answer: "Troca de tela, troca de bateria, câmera, conector de carga, alto-falante, microfone, botões, tampa traseira e avaliação de placa. Informe o modelo exato pelo WhatsApp para confirmarmos a peça antes da sua visita." },
      { question: "O conserto do iPhone apaga meus dados?", answer: "Reparos como tela e bateria não apagam fotos, conversas e aplicativos. Mesmo assim, recomendamos manter o backup do iCloud ou do computador em dia antes de qualquer serviço." },
      { question: "Vale a pena consertar um iPhone mais antigo?", answer: "Na maioria dos casos, sim, principalmente quando o problema é tela ou bateria e o restante do aparelho está bom. No diagnóstico gratuito a equipe avalia o estado geral e você decide com o orçamento em mãos, sem compromisso." },
      { question: "Preciso agendar o conserto?", answer: "Não é obrigatório, mas chamar antes no WhatsApp informando o modelo e o defeito agiliza tudo: a loja confirma a disponibilidade da peça e orienta qual unidade fica mais prática para você." }
    ],
    contentHtml: `
      <h2>iPhone quebrado em Curitiba: consertar costuma valer a pena</h2>
      <p>O <strong>conserto de iPhone em Curitiba</strong> é um dos serviços mais procurados em assistência técnica, e por um motivo simples: o aparelho costuma continuar rápido e atualizado por anos, então trocar a peça defeituosa devolve o celular ao uso pleno por muito menos do que um modelo novo. Tela trincada, bateria que não dura o dia, câmera embaçada ou conector que só carrega em certa posição são problemas com solução conhecida e reparo bem definido.</p>
      <p>Antes de qualquer decisão, o passo certo é o <strong>diagnóstico gratuito</strong>: ele separa o defeito real de sintomas parecidos. Um iPhone que desliga sozinho, por exemplo, pode ser bateria desgastada, mas também pode ser outro componente. Diagnosticar antes evita trocar peça à toa.</p>
      <h2>Reparos de iPhone mais procurados</h2>
      <ul>
        <li><strong>Troca de tela:</strong> vidro trincado, manchas, listras, touch falhando ou tela preta com o aparelho ligando.</li>
        <li><strong>Troca de bateria:</strong> autonomia curta, desligamentos inesperados, porcentagem instável ou bateria estufada levantando a tela.</li>
        <li><strong>Câmera:</strong> imagem embaçada, tremendo, com manchas ou câmera que não abre, comum depois de quedas.</li>
        <li><strong>Conector de carga:</strong> só carrega com o cabo em certa posição, carrega muito devagar ou não reconhece o carregador.</li>
        <li><strong>Áudio e botões:</strong> alto-falante baixo ou chiando, microfone falhando em ligações, botões duros ou sem resposta.</li>
        <li><strong>Tampa traseira e carcaça:</strong> vidro traseiro quebrado e amassados que comprometem o uso e a proteção interna.</li>
        <li><strong>Placa:</strong> aparelho que não liga, não carrega ou apresentou defeito depois de contato com água passa por avaliação específica.</li>
      </ul>
      <h2>Como funciona o atendimento na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, você chega, a equipe testa o aparelho na sua frente e apresenta o diagnóstico com o orçamento e as condições de garantia do serviço. Só depois da sua autorização o reparo começa. Como cada geração de iPhone usa peças próprias, o ideal é chamar no WhatsApp informando o modelo exato, como iPhone 11, 12, 13, 14 ou 15, para a loja confirmar a disponibilidade antes de você sair de casa.</p>
      <p>Também atendemos <strong>Xiaomi, Samsung, Motorola e Realme</strong>, então se a família tem aparelhos de marcas diferentes, dá para resolver tudo no mesmo lugar, com o mesmo padrão de diagnóstico e garantia.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul de Curitiba.</p>
      <p>Moradores de São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também são atendidos nas duas lojas. Veja aqui no site as páginas de atendimento por bairro e cidade para escolher a unidade mais perto do seu caminho.</p>
      <h2>Depois do conserto: proteja o iPhone</h2>
      <p>Com o reparo feito e testado, película de vidro bem aplicada e capinha com bordas elevadas reduzem muito a chance de repetir o problema. Na própria loja você encontra acessórios e já sai com a película aplicada. Mantenha também o backup em dia: ele é a sua segurança para qualquer imprevisto futuro.</p>
      <p>Seu iPhone apresentou algum defeito? Chame a SUNCELL no WhatsApp, informe o modelo e descreva o problema. A gente orienta você sobre a melhor unidade e os próximos passos para deixar o aparelho como novo.</p>
    `
  },
  "conserto-de-xiaomi-em-curitiba": {
    slug: "conserto-de-xiaomi-em-curitiba",
    title: "Conserto de Xiaomi em Curitiba: Tela, Bateria e Conector de Carga",
    metaDescription: "Xiaomi com tela quebrada, bateria fraca ou sem carregar em Curitiba? Veja os reparos mais procurados e onde consertar com diagnóstico gratuito na SUNCELL, no Guaíra e no Alto Boqueirão.",
    category: "Assistência Técnica",
    date: "14 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-conserto-de-xiaomi-curitiba.svg",
    summary: "Guia completo sobre conserto de Xiaomi em Curitiba: linhas Redmi, Redmi Note, Poco e Mi, troca de tela e bateria, conector de carga, câmera e placa, com diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Conserto de Xiaomi", "Assistência Xiaomi Curitiba", "Redmi Note", "Troca de Tela Xiaomi"],
    faq: [
      { question: "Onde consertar Xiaomi em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Vocês consertam Redmi, Redmi Note e Poco?", answer: "Sim. Atendemos as principais linhas da Xiaomi, incluindo Redmi, Redmi Note, Poco e Mi, além de iPhone, Samsung, Motorola e Realme. Informe o modelo exato pelo WhatsApp para confirmarmos a peça." },
      { question: "Meu Xiaomi não carrega. O que pode ser?", answer: "As causas mais comuns são conector de carga desgastado ou com sujeira, cabo ou carregador com defeito e bateria no fim da vida útil. No diagnóstico gratuito a equipe testa cada possibilidade antes de indicar o reparo." },
      { question: "A troca de tela ou bateria apaga meus dados?", answer: "Não. Esses reparos não apagam fotos, conversas e aplicativos. Ainda assim, manter o backup atualizado é sempre recomendado antes de qualquer serviço." },
      { question: "Preciso agendar o conserto do Xiaomi?", answer: "Não é obrigatório, mas chamar antes no WhatsApp com o modelo e o defeito agiliza o atendimento: a loja confirma a disponibilidade da peça e indica a unidade mais prática para você." }
    ],
    contentHtml: `
      <h2>Conserto de Xiaomi em Curitiba: reparo certo para cada linha</h2>
      <p>A Xiaomi está entre as marcas mais usadas em Curitiba, com linhas para todos os bolsos: <strong>Redmi, Redmi Note, Poco e Mi</strong>. Com tanto aparelho em uso, o <strong>conserto de Xiaomi</strong> virou rotina em assistência técnica: tela quebrada depois de uma queda, bateria que já não aguenta o dia, conector de carga falhando e câmera com problema são os defeitos que mais aparecem.</p>
      <p>Cada modelo usa peças próprias, e é aí que o <strong>diagnóstico gratuito</strong> faz diferença: a equipe identifica o defeito real, confirma o modelo exato do aparelho e só então apresenta o orçamento, com as condições de garantia do serviço. Você decide sem compromisso.</p>
      <h2>Defeitos mais comuns em aparelhos Xiaomi</h2>
      <ul>
        <li><strong>Tela quebrada ou sem imagem:</strong> vidro trincado, manchas, listras, touch falhando ou tela preta com o aparelho vibrando e recebendo chamadas.</li>
        <li><strong>Bateria fraca ou estufada:</strong> autonomia curta, desligamentos inesperados, porcentagem pulando e tampa traseira levantando, sinal de bateria inchada que pede troca imediata.</li>
        <li><strong>Não carrega ou carrega devagar:</strong> conector de carga desgastado, sujeira acumulada na entrada ou bateria no fim da vida útil.</li>
        <li><strong>Câmera com defeito:</strong> imagem embaçada, foco que não firma, manchas na foto ou câmera que não abre após queda.</li>
        <li><strong>Botões e áudio:</strong> botão de ligar ou de volume sem resposta, alto-falante baixo, microfone falhando em chamadas.</li>
        <li><strong>Aparelho que não liga:</strong> pode envolver bateria, conector ou placa, e passa por avaliação específica, inclusive após contato com água.</li>
      </ul>
      <h2>Como funciona o reparo na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o atendimento começa com testes na sua frente: tela, touch, carregamento, bateria, câmeras, áudio e botões. Com o diagnóstico fechado, você recebe o orçamento e autoriza o serviço conhecendo a garantia. Para agilizar, chame antes no WhatsApp informando o modelo exato, como Redmi Note 12, Redmi 13C ou Poco X6, para a loja confirmar a disponibilidade da peça.</p>
      <p>Além de Xiaomi, atendemos <strong>iPhone, Samsung, Motorola e Realme</strong>. Se na sua casa há aparelhos de marcas diferentes, dá para resolver tudo nas mesmas lojas, com o mesmo padrão de atendimento.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <h2>Depois do conserto: cuide bem do seu Xiaomi</h2>
      <p>Película de vidro bem aplicada, capinha com bordas elevadas e carregador de qualidade prolongam a vida do aparelho e evitam repetir o reparo. Na própria loja você encontra acessórios e já sai com a película aplicada. E mantenha o backup das fotos e conversas em dia, como precaução para qualquer imprevisto.</p>
      <p>Seu Xiaomi apresentou defeito? Chame a SUNCELL no WhatsApp, informe o modelo e conte o que aconteceu. A gente orienta você sobre a melhor unidade e os próximos passos para deixar o aparelho como novo.</p>
    `
  }
  ,
  "conserto-de-samsung-em-curitiba": {
    slug: "conserto-de-samsung-em-curitiba",
    title: "Conserto de Samsung em Curitiba: Tela, Bateria e Conector de Carga",
    metaDescription: "Samsung Galaxy com tela quebrada, bateria fraca ou sem carregar em Curitiba? Veja os reparos mais procurados e onde consertar com diagnóstico gratuito na SUNCELL, no Guaíra e no Alto Boqueirão.",
    category: "Assistência Técnica",
    date: "16 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-conserto-de-samsung-curitiba.svg",
    summary: "Guia completo sobre conserto de Samsung em Curitiba: linhas Galaxy A, Galaxy S, Galaxy M e Galaxy Z, troca de tela e bateria, conector de carga, câmera e placa, com diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Conserto de Samsung", "Assistência Samsung Curitiba", "Galaxy A", "Troca de Tela Samsung"],
    faq: [
      { question: "Onde consertar Samsung em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Vocês consertam Galaxy A, Galaxy S e Galaxy M?", answer: "Sim. Atendemos as principais linhas Samsung, incluindo Galaxy A, Galaxy S, Galaxy M e modelos dobráveis da linha Galaxy Z, além de iPhone, Xiaomi, Motorola e Realme. Informe o modelo exato pelo WhatsApp para confirmarmos a peça." },
      { question: "Meu Samsung não carrega. O que pode ser?", answer: "As causas mais comuns são conector de carga desgastado ou com sujeira, cabo ou carregador com defeito e bateria no fim da vida útil. No diagnóstico gratuito a equipe testa cada possibilidade antes de indicar o reparo." },
      { question: "A troca de tela ou bateria apaga meus dados?", answer: "Não. Esses reparos não apagam fotos, conversas e aplicativos. Ainda assim, manter o backup atualizado é sempre recomendado antes de qualquer serviço." },
      { question: "Preciso agendar o conserto do Samsung?", answer: "Não é obrigatório, mas chamar antes no WhatsApp com o modelo e o defeito agiliza o atendimento: a loja confirma a disponibilidade da peça e indica a unidade mais prática para você." }
    ],
    contentHtml: `
      <h2>Conserto de Samsung em Curitiba: reparo certo para cada linha Galaxy</h2>
      <p>A Samsung está entre as marcas mais usadas em Curitiba, com aparelhos para todos os perfis: <strong>Galaxy A</strong> no dia a dia, <strong>Galaxy S</strong> nos modelos premium, <strong>Galaxy M</strong> com bateria grande e os dobráveis da linha <strong>Galaxy Z</strong>. Com tanto aparelho em uso, o <strong>conserto de Samsung</strong> é rotina em assistência técnica: tela quebrada depois de uma queda, bateria que já não aguenta o dia, conector de carga falhando e câmera com problema são os defeitos que mais aparecem.</p>
      <p>Cada modelo usa peças próprias, e é aí que o <strong>diagnóstico gratuito</strong> faz diferença: a equipe identifica o defeito real, confirma o modelo exato do aparelho e só então apresenta o orçamento, com as condições de garantia do serviço. Você decide sem compromisso.</p>
      <h2>Defeitos mais comuns em aparelhos Samsung</h2>
      <ul>
        <li><strong>Tela quebrada ou sem imagem:</strong> vidro trincado, manchas, listras, touch falhando ou tela preta com o aparelho vibrando e recebendo chamadas. Nos modelos com tela AMOLED, uma queda pode danificar o display mesmo com o vidro aparentemente inteiro.</li>
        <li><strong>Bateria fraca ou estufada:</strong> autonomia curta, desligamentos inesperados, porcentagem pulando e tampa traseira levantando, sinal de bateria inchada que pede troca imediata.</li>
        <li><strong>Não carrega ou carrega devagar:</strong> conector de carga desgastado, sujeira acumulada na entrada USB-C ou bateria no fim da vida útil.</li>
        <li><strong>Câmera com defeito:</strong> imagem embaçada, foco que não firma, manchas na foto ou câmera que não abre após queda.</li>
        <li><strong>Botões e áudio:</strong> botão de ligar ou de volume sem resposta, alto-falante baixo, microfone falhando em chamadas.</li>
        <li><strong>Aparelho que não liga:</strong> pode envolver bateria, conector ou placa, e passa por avaliação específica, inclusive após contato com água.</li>
      </ul>
      <h2>Como funciona o reparo na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o atendimento começa com testes na sua frente: tela, touch, carregamento, bateria, câmeras, áudio e botões. Com o diagnóstico fechado, você recebe o orçamento e autoriza o serviço conhecendo a garantia. Para agilizar, chame antes no WhatsApp informando o modelo exato, como Galaxy A15, Galaxy A35, Galaxy S23 ou Galaxy M35, para a loja confirmar a disponibilidade da peça.</p>
      <p>Além de Samsung, atendemos <strong>iPhone, Xiaomi, Motorola e Realme</strong>. Se na sua casa há aparelhos de marcas diferentes, dá para resolver tudo nas mesmas lojas, com o mesmo padrão de atendimento.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <h2>Depois do conserto: cuide bem do seu Samsung</h2>
      <p>Película de vidro bem aplicada, capinha com bordas elevadas e carregador de qualidade prolongam a vida do aparelho e evitam repetir o reparo. Na própria loja você encontra acessórios e já sai com a película aplicada. E mantenha o backup das fotos e conversas em dia, como precaução para qualquer imprevisto.</p>
      <p>Seu Samsung apresentou defeito? Chame a SUNCELL no WhatsApp, informe o modelo e conte o que aconteceu. A gente orienta você sobre a melhor unidade e os próximos passos para deixar o aparelho como novo.</p>
    `
  },
  "conector-de-carga-de-celular-em-curitiba": {
    slug: "conector-de-carga-de-celular-em-curitiba",
    title: "Celular Não Carrega em Curitiba: Troca do Conector de Carga",
    metaDescription: "Celular que só carrega em certa posição, carrega devagar ou não carrega em Curitiba? Veja as causas, quando trocar o conector de carga e onde fazer com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "16 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-conector-de-carga-celular-curitiba.svg",
    summary: "Guia completo sobre conector de carga de celular em Curitiba: sinais de conector desgastado, diferença entre sujeira, cabo, bateria e placa, como funciona a troca e onde fazer nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Conector de Carga", "Celular Não Carrega", "Assistência Técnica Curitiba", "Conserto de Celular"],
    faq: [
      { question: "Onde trocar o conector de carga do celular em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Celular só carrega em certa posição. É o conector?", answer: "Na maioria dos casos, sim: conector desgastado, com folga ou com sujeira acumulada faz o cabo falhar conforme a posição. No diagnóstico gratuito a equipe testa cabo, carregador, conector e bateria para confirmar a causa antes do reparo." },
      { question: "Limpar o conector resolve ou precisa trocar?", answer: "Depende. Se o problema for apenas sujeira e fiapos acumulados, a limpeza técnica pode resolver. Se os contatos estão desgastados, tortos ou oxidados, a troca do conector é a solução definitiva. Evite enfiar objetos metálicos na entrada, pois isso danifica os contatos." },
      { question: "Vocês trocam conector de iPhone, Xiaomi e Samsung?", answer: "Sim, atendemos as principais marcas, incluindo iPhone, Xiaomi, Samsung, Motorola e Realme, com conectores USB-C e Lightning conforme o modelo. Informe o modelo exato pelo WhatsApp para confirmarmos a peça." },
      { question: "A troca do conector apaga meus dados?", answer: "Não. A substituição do conector de carga não apaga fotos, conversas e aplicativos. Ainda assim, manter o backup atualizado é sempre recomendado antes de qualquer reparo." }
    ],
    contentHtml: `
      <h2>Celular não carrega: o conector é o suspeito número um</h2>
      <p>Poucos defeitos irritam tanto quanto o <strong>celular que não carrega</strong>: você conecta o cabo, nada acontece, e o aparelho vai ficando sem bateria bem na hora em que mais precisa dele. Em Curitiba, a <strong>troca do conector de carga</strong> está entre os reparos mais procurados em assistência técnica, porque o conector é a peça que mais sofre desgaste no uso diário: são centenas de encaixes de cabo por ano, poeira e fiapos do bolso e, às vezes, o cabo puxado de lado enquanto o aparelho carrega.</p>
      <p>Antes de trocar qualquer peça, porém, é preciso confirmar a causa. Um celular que não carrega pode ter problema no <strong>cabo</strong>, no <strong>carregador</strong>, no <strong>conector</strong>, na <strong>bateria</strong> ou, em casos menos comuns, na <strong>placa</strong>. É para isso que serve o <strong>diagnóstico gratuito</strong>: testar cada possibilidade e indicar só o reparo necessário.</p>
      <h2>Sinais de conector de carga desgastado</h2>
      <ul>
        <li><strong>Só carrega em certa posição</strong>, segurando o cabo ou apoiando o aparelho de um jeito específico.</li>
        <li><strong>Cabo folgado</strong>, que não firma na entrada e sai com qualquer movimento.</li>
        <li><strong>Carregamento muito lento</strong> ou que interrompe sozinho depois de alguns minutos.</li>
        <li><strong>Aparelho não reconhece o carregador</strong>, mesmo com cabo e fonte funcionando em outro celular.</li>
        <li><strong>Aviso de umidade ou sujeira</strong> na porta de carga que não desaparece.</li>
        <li><strong>Computador não reconhece o aparelho</strong> pelo cabo, embora a carga até funcione.</li>
      </ul>
      <h2>Sujeira, desgaste ou oxidação: cada causa tem uma solução</h2>
      <p>Se o problema for apenas <strong>sujeira e fiapos acumulados</strong> dentro da entrada, uma limpeza técnica feita com as ferramentas certas pode devolver o encaixe firme do cabo. Já quando os <strong>contatos estão desgastados, tortos ou oxidados</strong>, por uso intenso ou contato com água, a solução definitiva é a <strong>troca do conector</strong>. Evite tentar limpar por conta própria com agulha, palito de metal ou outros objetos pontiagudos: um deslize pode entortar os contatos e transformar um problema simples em reparo maior.</p>
      <p>Também vale testar o básico antes de sair de casa: outro cabo, outro carregador e outra tomada. Se com acessórios diferentes o comportamento continua igual, a chance de o defeito estar no aparelho é alta, e aí a avaliação em assistência técnica é o caminho.</p>
      <h2>Como funciona a troca do conector na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, a equipe testa o carregamento com acessórios próprios, examina a entrada de carga, confere a saúde da bateria e descarta defeito de placa. Com o diagnóstico fechado, você recebe o orçamento e as condições de garantia antes de autorizar o serviço. Atendemos conectores <strong>USB-C e Lightning</strong> das principais marcas, incluindo <strong>iPhone, Xiaomi, Samsung, Motorola e Realme</strong>. Como cada modelo usa uma peça específica, chame no WhatsApp informando o modelo exato do aparelho para confirmarmos a disponibilidade.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <h2>Depois da troca: hábitos que protegem o conector novo</h2>
      <p>Encaixe o cabo sem forçar, evite usar o celular com o cabo tensionado de lado, prefira cabos e carregadores de qualidade e mantenha a entrada de carga longe de poeira e umidade. Com esses cuidados simples, o conector novo dura muito mais.</p>
      <p>Seu celular parou de carregar ou só carrega em certa posição? Chame a SUNCELL no WhatsApp, informe o modelo e conte os sintomas. A gente orienta você sobre a melhor unidade e os próximos passos para voltar a carregar sem sofrimento.</p>
    `
  }
  ,
  "celular-molhado-caiu-na-agua-em-curitiba": {
    slug: "celular-molhado-caiu-na-agua-em-curitiba",
    title: "Celular Caiu na Água em Curitiba: O Que Fazer e Onde Consertar",
    metaDescription: "Celular caiu na água, na piscina ou no vaso em Curitiba? Veja o que fazer nas primeiras horas, por que o arroz não resolve e onde fazer a desoxidação com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "18 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-celular-molhado-curitiba.svg",
    summary: "Guia completo sobre celular molhado em Curitiba: primeiros socorros certos, erros que pioram o dano, como funciona a desoxidação e a avaliação de placa, tela e bateria nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Celular Molhado", "Celular Caiu na Água", "Desoxidação de Celular", "Assistência Técnica Curitiba"],
    faq: [
      { question: "Onde consertar celular que caiu na água em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito. Quanto mais rápido o aparelho chegar, maiores as chances de recuperação." },
      { question: "Colocar o celular no arroz resolve?", answer: "Não. O arroz absorve só a umidade superficial e não remove a água nem a oxidação de dentro do aparelho. Enquanto o celular fica no arroz, a corrosão avança na placa. O correto é desligar o aparelho, não carregar e levar o quanto antes para a desoxidação em assistência técnica." },
      { question: "Posso ligar ou carregar o celular depois que ele molhou?", answer: "Não. Ligar ou conectar o carregador com água dentro do aparelho pode causar curto-circuito e queimar componentes da placa. Mantenha o celular desligado até a avaliação técnica." },
      { question: "Celular molhado tem conserto?", answer: "Na maioria dos casos, sim, principalmente quando o aparelho chega rápido para a desoxidação. O diagnóstico gratuito avalia placa, tela, bateria, conector e câmeras, e você só autoriza o reparo conhecendo o orçamento e a garantia." },
      { question: "Meu celular é resistente à água. Preciso me preocupar?", answer: "Sim. A vedação perde eficiência com o tempo, quedas e trocas de tela, e a resistência não cobre água salgada, vapor ou produtos químicos. Se o aparelho apresentar qualquer sintoma depois de molhar, vale a avaliação." }
    ],
    contentHtml: `
      <h2>Celular caiu na água: as primeiras horas decidem o conserto</h2>
      <p>Piscina, vaso sanitário, pia, chuva forte no caminho do trabalho: o <strong>celular molhado</strong> é um dos acidentes mais comuns em Curitiba, e também um dos que mais dependem de rapidez. A água que entra no aparelho começa a oxidar a placa e os conectores em poucas horas, e é essa <strong>oxidação</strong>, e não a água em si, que costuma condenar o celular. Por isso, o que você faz nas primeiras horas faz toda a diferença entre um reparo simples e um prejuízo maior.</p>
      <p>A boa notícia: na maioria dos casos, o aparelho tem conserto, principalmente quando chega rápido à assistência para a <strong>desoxidação</strong>. Neste guia você vê os primeiros socorros certos, os erros que pioram o dano e como funciona a recuperação na <strong>SUNCELL</strong>.</p>
      <h2>O que fazer imediatamente quando o celular molha</h2>
      <ul>
        <li><strong>Desligue o aparelho na hora</strong> e não tente ligar para testar.</li>
        <li><strong>Não conecte o carregador</strong>: com água dentro, o carregador pode causar curto-circuito na placa.</li>
        <li><strong>Retire capinha, chip e cartão de memória</strong>, se o modelo permitir, e seque o exterior com um pano macio.</li>
        <li><strong>Não use secador de cabelo nem calor</strong>: o calor empurra a umidade para dentro e pode danificar tela e bateria.</li>
        <li><strong>Não aperte botões repetidamente</strong> e não sacuda o aparelho tentando tirar a água.</li>
        <li><strong>Leve o quanto antes à assistência técnica</strong> para a desoxidação, de preferência no mesmo dia.</li>
      </ul>
      <h2>Por que o arroz não resolve</h2>
      <p>O truque do arroz é famoso, mas não funciona como conserto: ele absorve apenas a umidade da superfície e <strong>não remove a água de dentro do aparelho nem interrompe a oxidação</strong> da placa, dos conectores e da bateria. Pior: enquanto o celular passa um ou dois dias no arroz, a corrosão avança em silêncio, e sintomas como tela manchada, câmera embaçada e falhas de carregamento aparecem depois. O arroz, no máximo, adia o problema. A solução real é abrir o aparelho, desconectar a bateria e fazer a <strong>limpeza química e a desoxidação</strong> com equipamentos próprios.</p>
      <h2>Como funciona a recuperação do celular molhado na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o aparelho molhado passa por abertura técnica, desconexão da bateria, desoxidação completa da placa e dos conectores e testes de todos os componentes: <strong>tela, touch, bateria, conector de carga, câmeras, áudio e botões</strong>. Com o diagnóstico fechado, você recebe o orçamento e as condições de garantia antes de autorizar qualquer reparo. Se alguma peça foi danificada pela água, como tela ou bateria, a troca é indicada com transparência, sem empurrar serviço desnecessário.</p>
      <p>Atendemos as principais marcas, incluindo <strong>iPhone, Xiaomi, Samsung, Motorola e Realme</strong>. E um cuidado importante: mesmo que o seu celular volte a ligar sozinho depois de secar, a oxidação pode continuar por dentro. Se ele molhou de verdade, a avaliação preventiva evita a falha semanas depois, justamente quando você já nem lembra do acidente.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Em caso de celular molhado, não espere o sintoma aparecer: chame no WhatsApp, conte o que aconteceu e traga o aparelho desligado.</p>
      <h2>Como evitar o próximo acidente com água</h2>
      <p>Capinha com boa vedação, cuidado redobrado perto de piscina e pia, nada de celular no bolso de trás perto do vaso e backup sempre atualizado: se o pior acontecer, pelo menos suas fotos e conversas estão a salvo. E lembre que a resistência à água dos modelos mais novos diminui com o tempo e com qualquer troca de tela.</p>
      <p>Seu celular caiu na água? Desligue agora, não carregue e chame a SUNCELL no WhatsApp. A gente orienta você sobre a unidade mais rápida e começa a desoxidação para dar ao seu aparelho a melhor chance de recuperação.</p>
    `
  },
  "troca-de-camera-de-celular-em-curitiba": {
    slug: "troca-de-camera-de-celular-em-curitiba",
    title: "Troca de Câmera de Celular em Curitiba: Fotos Embaçadas, Foco e Manchas",
    metaDescription: "Câmera do celular embaçada, com manchas, sem foco ou que não abre em Curitiba? Veja as causas, quando limpar, trocar a lente ou o módulo e onde fazer com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "18 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-troca-de-camera-celular-curitiba.svg",
    summary: "Guia completo sobre troca de câmera de celular em Curitiba: fotos embaçadas, manchas, foco falhando, vidro da lente quebrado e câmera que não abre, com diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Troca de Câmera de Celular", "Câmera Embaçada", "Assistência Técnica Curitiba", "Conserto de Celular"],
    faq: [
      { question: "Onde trocar a câmera do celular em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Foto embaçada é sempre defeito da câmera?", answer: "Não. Pode ser apenas o vidro da lente sujo, riscado ou quebrado, umidade dentro do aparelho ou sujeira no sensor. No diagnóstico gratuito a equipe identifica se resolve com limpeza, troca do vidro da lente ou troca do módulo da câmera." },
      { question: "Quanto tempo depois de uma queda a câmera pode falhar?", answer: "A falha pode aparecer na hora ou dias depois, quando o conector do módulo se solta por completo ou a oxidação avança. Se a câmera começou a falhar depois de uma queda, vale avaliar mesmo que o restante do aparelho pareça normal." },
      { question: "Vocês trocam câmera de iPhone, Xiaomi e Samsung?", answer: "Sim, atendemos as principais marcas, incluindo iPhone, Xiaomi, Samsung, Motorola e Realme, nas câmeras traseiras e na câmera frontal de selfie. Informe o modelo exato pelo WhatsApp para confirmarmos a peça." },
      { question: "A troca da câmera apaga minhas fotos?", answer: "Não. A substituição do módulo da câmera não apaga fotos, conversas e aplicativos, que ficam na memória do aparelho. Ainda assim, manter o backup atualizado é sempre recomendado." }
    ],
    contentHtml: `
      <h2>Câmera do celular com defeito: nem sempre é o módulo</h2>
      <p>A câmera virou a função mais usada do celular, e também uma das que mais sofrem com quedas. <strong>Foto embaçada, manchas escuras nas imagens, foco que não firma, vidro da lente trincado e câmera que simplesmente não abre</strong> estão entre os defeitos mais atendidos em Curitiba. A boa notícia é que nem todo problema de imagem pede a <strong>troca da câmera</strong>: às vezes é só o vidro externo da lente, sujeira ou umidade. É o <strong>diagnóstico gratuito</strong> que separa uma coisa da outra.</p>
      <p>Neste guia você entende os sintomas mais comuns, o que cada um costuma significar e como funciona o reparo na <strong>SUNCELL</strong>, para as câmeras traseiras e também para a câmera frontal de selfie.</p>
      <h2>Sintomas e causas mais comuns</h2>
      <ul>
        <li><strong>Fotos embaçadas ou sem foco:</strong> mecanismo de foco travado após queda, sujeira interna ou módulo deslocado.</li>
        <li><strong>Manchas escuras ou pontos nas fotos:</strong> poeira ou sujeira sobre o sensor, comum quando o vidro da lente quebra e deixa o interior exposto.</li>
        <li><strong>Vidro da lente quebrado ou riscado:</strong> além de prejudicar a imagem, expõe o módulo à poeira e à umidade; a troca do vidro protege a câmera.</li>
        <li><strong>Câmera não abre ou fecha sozinha:</strong> pode ser conector solto após queda, defeito no módulo ou, em alguns casos, falha de software, que o diagnóstico também verifica.</li>
        <li><strong>Imagem tremendo ou fazendo barulho ao focar:</strong> sinal clássico de dano no estabilizador óptico, frequente depois de quedas e vibração intensa, como no suporte de moto.</li>
        <li><strong>Câmera frontal ruim:</strong> selfie embaçada e desbloqueio facial falhando, com troca do módulo frontal como solução.</li>
      </ul>
      <h2>Limpeza, vidro da lente ou troca do módulo: como decidir</h2>
      <p>Se o problema estiver só no <strong>vidro externo da lente</strong>, a troca dele resolve sem mexer no módulo, desde que o sensor não tenha sido contaminado. <strong>Sujeira e umidade leves</strong> podem ser resolvidas com limpeza técnica na abertura do aparelho. Já quando o <strong>foco, o estabilizador ou o sensor</strong> estão danificados, a solução é a <strong>troca do módulo da câmera</strong> por um compatível com o modelo exato do aparelho. Em todos os casos, o orçamento e a garantia são apresentados antes de você autorizar o serviço.</p>
      <p>Evite soluções caseiras: abrir o aparelho sem ferramenta adequada, soprar ar comprimido na lente ou passar produtos de limpeza no vidro costuma piorar o quadro e pode condenar um módulo que ainda tinha salvação.</p>
      <h2>Como funciona a troca de câmera na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, a equipe testa as câmeras traseiras e frontal, confere foco, estabilização e flash, examina o vidro da lente e verifica se houve entrada de poeira ou umidade. Com o diagnóstico fechado, você decide com o orçamento em mãos. Atendemos <strong>iPhone, Xiaomi, Samsung, Motorola e Realme</strong>; como cada modelo usa um módulo específico, chame no WhatsApp informando o modelo exato para confirmarmos a disponibilidade da peça.</p>
      <p>Depois da troca, proteja o investimento: capinha com borda elevada ao redor das câmeras e película própria para a lente evitam a repetição do problema nas próximas quedas.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>A câmera do seu celular está embaçada, com manchas ou sem foco? Chame a SUNCELL no WhatsApp, informe o modelo e conte o que aconteceu. A gente orienta você sobre a melhor unidade e os próximos passos para voltar a fotografar com nitidez.</p>
    `
  }
  ,
  "conserto-de-motorola-em-curitiba": {
    slug: "conserto-de-motorola-em-curitiba",
    title: "Conserto de Motorola em Curitiba: Tela, Bateria e Placa com Diagnóstico Gratuito",
    metaDescription: "Motorola Moto G, Moto E ou Edge com tela quebrada, bateria viciada ou que não liga em Curitiba? Veja os defeitos mais comuns e onde consertar com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "20 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-conserto-de-motorola-curitiba.svg",
    summary: "Guia completo sobre conserto de Motorola em Curitiba: tela, bateria, conector de carga, câmera e placa das linhas Moto G, Moto E e Edge, com diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Conserto de Motorola", "Moto G", "Assistência Técnica Curitiba", "Conserto de Celular"],
    faq: [
      { question: "Onde consertar Motorola em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Vocês consertam quais modelos de Motorola?", answer: "Atendemos as linhas Moto G, Moto E, Moto Edge e modelos mais antigos da marca. Informe o modelo exato pelo WhatsApp para confirmarmos a disponibilidade da peça antes de você sair de casa." },
      { question: "Motorola que não liga tem conserto?", answer: "Na maioria dos casos, sim. Pode ser bateria, conector de carga, botão power ou falha de placa. O diagnóstico gratuito identifica a causa e você só autoriza o reparo conhecendo o orçamento e a garantia." },
      { question: "A troca de tela do Motorola apaga meus dados?", answer: "Não. A troca da tela ou da bateria não apaga fotos, conversas e aplicativos, que ficam na memória do aparelho. Mesmo assim, manter o backup atualizado é sempre recomendado." },
      { question: "Quanto custa consertar um Motorola?", answer: "O valor depende do modelo e do defeito, por isso o diagnóstico é gratuito: a equipe avalia o aparelho, confirma a peça necessária e apresenta o orçamento e a garantia antes de qualquer serviço, sem compromisso." }
    ],
    contentHtml: `
      <h2>Motorola é uma das marcas mais consertadas em Curitiba</h2>
      <p>As linhas <strong>Moto G, Moto E e Moto Edge</strong> estão entre os celulares mais usados no Brasil, e também entre os que mais passam pela bancada: <strong>tela quebrada, bateria que não dura, conector de carga com folga e aparelho que não liga</strong> lideram os atendimentos. A boa notícia é que o <strong>conserto de Motorola</strong> costuma ser viável e compensa bem mais do que trocar de aparelho, desde que o diagnóstico seja honesto.</p>
      <p>Neste guia você vê os defeitos mais comuns por linha, o que cada sintoma costuma significar e como funciona o reparo na <strong>SUNCELL</strong>.</p>
      <h2>Defeitos mais comuns por linha Motorola</h2>
      <ul>
        <li><strong>Moto G:</strong> troca de tela após quedas, bateria inchada ou viciada depois de 2 a 3 anos de uso e conector de carga com mau contato.</li>
        <li><strong>Moto E:</strong> tela e touch falhando, bateria que descarrega rápido e aparelho lento por desgaste de uso intenso.</li>
        <li><strong>Moto Edge:</strong> tela curva trincada, câmera com foco falhando e bateria com perda de autonomia.</li>
        <li><strong>Modelos mais antigos:</strong> botão power afundado, alto-falante baixo e falhas de carregamento, geralmente resolvidas com troca do componente.</li>
      </ul>
      <h2>Troca de tela, bateria ou placa: como o diagnóstico decide</h2>
      <p>Nem todo Motorola que apaga precisa de placa nova, e nem toda tela trincada pede o módulo completo. No <strong>diagnóstico gratuito</strong>, a equipe testa <strong>tela, touch, bateria, conector de carga, câmeras, áudio e botões</strong>, verifica se houve entrada de umidade e só então indica o reparo exato, com orçamento e garantia apresentados antes da sua autorização.</p>
      <p>Evite abrir o aparelho em casa: os modelos atuais têm bateria colada e cabos delicados, e uma tentativa caseira pode transformar um reparo simples em dano de placa. Se o aparelho molhou, desligue, não carregue e traga o quanto antes para a desoxidação.</p>
      <h2>Como funciona o conserto de Motorola na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o atendimento começa pela avaliação completa e gratuita. Como cada modelo usa peças específicas, chame no WhatsApp informando o modelo exato, como Moto G54 ou Moto Edge 40, para confirmarmos a disponibilidade da peça. Com o reparo autorizado, o aparelho passa pelos testes finais de todas as funções antes da entrega.</p>
      <p>Depois do conserto, proteja o investimento: capinha reforçada e película de vidro custam pouco perto de uma segunda troca de tela.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>Seu Motorola quebrou, parou de carregar ou a bateria não dura mais? Chame a SUNCELL no WhatsApp, informe o modelo e conte o que aconteceu. A gente confirma a peça, orienta sobre a melhor unidade e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  },
  "troca-de-tela-de-iphone-em-curitiba": {
    slug: "troca-de-tela-de-iphone-em-curitiba",
    title: "Troca de Tela de iPhone em Curitiba: Trincada, Sem Touch ou com Manchas",
    metaDescription: "Tela do iPhone trincada, sem touch, com manchas ou linhas em Curitiba? Veja quando trocar só o vidro ou o display completo e onde fazer com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "20 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-troca-de-tela-de-iphone-curitiba.svg",
    summary: "Guia completo sobre troca de tela de iPhone em Curitiba: vidro trincado, touch falhando, manchas e linhas no display, diferença entre vidro e display completo e diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Troca de Tela de iPhone", "Tela de iPhone Trincada", "Assistência Técnica Curitiba", "Conserto de iPhone"],
    faq: [
      { question: "Onde trocar a tela do iPhone em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Dá para trocar só o vidro do iPhone?", answer: "Depende do dano. Se só o vidro trincou e o display e o touch funcionam perfeitamente, em alguns modelos a troca só do vidro é possível. Se há manchas, linhas, falhas de touch ou pontos sem imagem, o correto é trocar o display completo. O diagnóstico gratuito confirma qual é o seu caso." },
      { question: "A troca de tela do iPhone apaga meus dados?", answer: "Não. Fotos, conversas, aplicativos e o Face ID ficam na memória e nos componentes do aparelho, não na tela. Ainda assim, manter o backup no iCloud atualizado é sempre recomendado antes de qualquer reparo." },
      { question: "Posso continuar usando o iPhone com a tela trincada?", answer: "Não é o ideal. O trinco tende a se espalhar, pode machucar o dedo, deixa poeira e umidade entrarem no aparelho e, com o tempo, danifica o display e o touch, encarecendo o reparo. Trocar cedo costuma sair mais em conta." },
      { question: "Vocês trocam tela de quais modelos de iPhone?", answer: "Atendemos desde modelos mais antigos até as linhas mais recentes do iPhone. Informe o modelo exato pelo WhatsApp para confirmarmos a disponibilidade da tela antes de você sair de casa." }
    ],
    contentHtml: `
      <h2>Tela de iPhone trincada: trocar cedo sai mais em conta</h2>
      <p>A <strong>troca de tela de iPhone</strong> é o conserto mais procurado em Curitiba, e também o que mais sofre com adiamento. Muita gente continua usando o aparelho com o vidro trincado, e o que era só um vidro quebrado vira <strong>display com manchas, linhas coloridas e touch falhando</strong>, um reparo maior e mais caro. Entender a diferença entre vidro e display completo ajuda a decidir na hora certa.</p>
      <p>Neste guia você vê os sintomas de cada tipo de dano, quando dá para trocar só o vidro e como funciona o reparo na <strong>SUNCELL</strong>.</p>
      <h2>Vidro trincado ou display danificado? Os sintomas</h2>
      <ul>
        <li><strong>Só o vidro trincou, imagem e touch perfeitos:</strong> dano externo; em alguns modelos, a troca só do vidro resolve.</li>
        <li><strong>Manchas pretas ou coloridas na imagem:</strong> display interno danificado, pede a troca do display completo.</li>
        <li><strong>Linhas verticais ou tela piscando:</strong> dano no display ou no cabo interno após a queda.</li>
        <li><strong>Touch falhando, toques fantasmas ou áreas mortas:</strong> camada de toque comprometida, geralmente resolvida com o display completo.</li>
        <li><strong>Tela totalmente preta, mas o iPhone vibra e toca:</strong> display apagado; o diagnóstico confirma se é a tela ou outro componente.</li>
      </ul>
      <h2>Por que não vale a pena adiar a troca</h2>
      <p>Além do risco de corte nos dedos, o vidro trincado abre caminho para <strong>poeira e umidade dentro do aparelho</strong>, que oxidam conectores e podem atingir placa, câmera e bateria. E cada nova queda sobre uma tela já fragilizada aumenta a chance de o display interno quebrar de vez. Trocar no primeiro dano mantém o reparo no menor nível possível.</p>
      <h2>Como funciona a troca de tela de iPhone na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o iPhone passa por testes de imagem, touch em toda a superfície, brilho e sensores antes e depois da troca. O <strong>diagnóstico é gratuito</strong> e o orçamento, com as condições de garantia, é apresentado antes de você autorizar o serviço. Como cada modelo usa uma tela específica, chame no WhatsApp informando o modelo exato, como iPhone 11, 12, 13 ou 14, para confirmarmos a disponibilidade.</p>
      <p>Depois da troca, proteja a tela nova: película de vidro e capinha com bordas elevadas absorvem a maior parte das quedas do dia a dia e evitam repetir o prejuízo.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>A tela do seu iPhone trincou ou o touch começou a falhar? Chame a SUNCELL no WhatsApp, informe o modelo e conte o que aconteceu. A gente confirma a disponibilidade da tela e orienta você sobre a unidade mais rápida para o reparo.</p>
    `
  }
  ,
  "troca-de-bateria-de-iphone-em-curitiba": {
    slug: "troca-de-bateria-de-iphone-em-curitiba",
    title: "Troca de Bateria de iPhone em Curitiba: Sinais de Desgaste e Saúde da Bateria",
    metaDescription: "Bateria do iPhone descarregando rápido, desligando sozinha ou com saúde abaixo de 80% em Curitiba? Veja os sinais de desgaste e onde trocar com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "21 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-troca-de-bateria-de-iphone-curitiba.svg",
    summary: "Guia completo sobre troca de bateria de iPhone em Curitiba: como consultar a saúde da bateria, sinais de desgaste, bateria inchada, desligamentos inesperados e diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Troca de Bateria de iPhone", "Saúde da Bateria", "Assistência Técnica Curitiba", "Conserto de iPhone"],
    faq: [
      { question: "Onde trocar a bateria do iPhone em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Como sei se a bateria do iPhone precisa ser trocada?", answer: "Consulte Ajustes, Bateria, Saúde da Bateria: abaixo de 80% de capacidade máxima, o próprio sistema indica manutenção. Outros sinais são descarregar muito rápido, desligar com carga aparente, travamentos e bateria inchada levantando a tela." },
      { question: "A troca de bateria do iPhone apaga meus dados?", answer: "Não. Fotos, conversas e aplicativos ficam na memória do aparelho, não na bateria. Mesmo assim, manter o backup no iCloud atualizado é sempre recomendado antes de qualquer reparo." },
      { question: "Bateria de iPhone inchada é perigosa?", answer: "Sim. Bateria inchada pode levantar e trincar a tela, danificar componentes internos e não deve ser pressionada nem furada. Desligue o aparelho, evite carregar e leve o quanto antes para a troca segura." },
      { question: "Quanto custa trocar a bateria do iPhone?", answer: "O valor depende do modelo, por isso o diagnóstico é gratuito: a equipe confirma o estado da bateria e do aparelho, apresenta o orçamento e a garantia antes de qualquer serviço, sem compromisso." }
    ],
    contentHtml: `
      <h2>Bateria de iPhone não dura para sempre: saiba a hora de trocar</h2>
      <p>A <strong>troca de bateria de iPhone</strong> é um dos reparos mais procurados em Curitiba, e também um dos mais adiados. Com o tempo, a bateria perde capacidade: o iPhone passa a <strong>descarregar rápido, desligar com carga no visor, travar em tarefas simples</strong> e, nos casos mais graves, inchar e levantar a tela. A boa notícia é que, na maioria das vezes, o aparelho está ótimo: só a bateria chegou ao fim da vida útil.</p>
      <p>Neste guia você aprende a consultar a <strong>saúde da bateria</strong>, reconhece os sinais de desgaste e entende como funciona a troca na <strong>SUNCELL</strong>.</p>
      <h2>Como consultar a saúde da bateria do iPhone</h2>
      <p>No próprio aparelho: abra <strong>Ajustes, toque em Bateria e depois em Saúde da Bateria e Carregamento</strong>. O campo Capacidade Máxima mostra quanto a bateria ainda entrega em relação a quando era nova. Abaixo de <strong>80%</strong>, o iOS costuma exibir o aviso de manutenção, e a diferença no dia a dia já é grande: menos horas de tela, quedas bruscas de porcentagem e desempenho reduzido.</p>
      <h2>Sinais de que a bateria do iPhone está no fim</h2>
      <ul>
        <li><strong>Descarrega muito rápido:</strong> sai de casa com 100% e precisa recarregar antes do fim do dia, mesmo com o mesmo uso de sempre.</li>
        <li><strong>Desliga sozinho com 20% ou 30% de carga:</strong> a porcentagem mostrada já não corresponde à energia real da bateria.</li>
        <li><strong>Travamentos e lentidão:</strong> com a bateria degradada, o sistema reduz o desempenho para evitar desligamentos.</li>
        <li><strong>Esquenta ao carregar ou em uso leve:</strong> sinal de esforço excessivo de uma bateria desgastada.</li>
        <li><strong>Bateria inchada:</strong> tela levantando nas bordas ou tampa traseira estufada; é o sinal mais urgente de todos.</li>
      </ul>
      <h2>Bateria inchada: não espere</h2>
      <p>Se a tela do iPhone começou a levantar ou aparece uma fresta na lateral, a bateria inchou. <strong>Não pressione a tela de volta, não fure e evite continuar carregando</strong>: o inchaço pode trincar o display, danificar componentes internos e transformar uma troca simples de bateria em um reparo bem maior. Desligue o aparelho e traga para a troca o quanto antes.</p>
      <h2>Como funciona a troca de bateria de iPhone na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o iPhone passa por testes de carga, consumo e saúde da bateria antes da troca, para confirmar que o problema é mesmo a bateria e não o conector de carga ou a placa. O <strong>diagnóstico é gratuito</strong> e o orçamento, com as condições de garantia, é apresentado antes de você autorizar o serviço. Como cada modelo usa uma bateria específica, chame no WhatsApp informando o modelo exato, como iPhone 11, 12, 13 ou 14, para confirmarmos a disponibilidade.</p>
      <p>Depois da troca, preserve a bateria nova: evite deixar o iPhone no sol ou dentro do carro quente, não use o aparelho intensamente enquanto carrega e prefira carregadores de boa qualidade.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>A bateria do seu iPhone não dura mais nada ou o aparelho desliga sozinho? Chame a SUNCELL no WhatsApp, informe o modelo e a saúde da bateria mostrada nos Ajustes. A gente confirma a disponibilidade e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  },
  "celular-travando-e-lento-em-curitiba": {
    slug: "celular-travando-e-lento-em-curitiba",
    title: "Celular Travando e Lento em Curitiba: Software, Memória Cheia ou Hardware?",
    metaDescription: "Celular travando, lento, esquentando ou fechando aplicativos em Curitiba? Veja as causas mais comuns, o que tentar com segurança e quando procurar assistência com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "21 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-celular-travando-lento-curitiba.svg",
    summary: "Guia completo sobre celular travando e lento em Curitiba: memória cheia, atualização de software, bateria degradada, superaquecimento e falha de hardware, com diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Celular Travando", "Celular Lento", "Atualização de Software", "Assistência Técnica Curitiba"],
    faq: [
      { question: "Onde levar o celular que está travando em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Por que o celular fica lento com o tempo?", answer: "As causas mais comuns são armazenamento quase cheio, sistema e aplicativos desatualizados, bateria degradada reduzindo o desempenho, superaquecimento e, em aparelhos mais antigos, desgaste de hardware. O diagnóstico identifica qual é o seu caso antes de qualquer gasto." },
      { question: "Formatar o celular resolve a lentidão?", answer: "Resolve quando a causa é software, arquivos acumulados ou algum aplicativo problemático. Mas formatar apaga tudo o que não estiver salvo em backup. Antes de formatar, vale fazer o diagnóstico gratuito: se a causa for bateria ou hardware, a formatação não resolve." },
      { question: "Celular esquentando muito é normal?", answer: "Esquentar em jogos pesados ou ao carregar é esperado. Esquentar em uso leve, com a bateria drenando rápido, costuma indicar bateria degradada, aplicativo em segundo plano consumindo demais ou problema de hardware, e merece avaliação." },
      { question: "A assistência consegue salvar meus dados de um celular travando?", answer: "Na maioria dos casos, sim: o diagnóstico avalia o aparelho sem apagar nada. Fotos, conversas e arquivos só são mexidos com a sua autorização, e a equipe orienta sobre backup antes de qualquer procedimento que envolva risco." }
    ],
    contentHtml: `
      <h2>Celular travando nem sempre é celular velho</h2>
      <p>Pouca coisa irrita mais do que <strong>celular travando, lento, fechando aplicativos sozinho ou demorando para abrir a câmera</strong> bem na hora de usar. Muita gente troca de aparelho achando que ele acabou, quando na verdade a causa costuma ser simples: <strong>memória cheia, sistema desatualizado ou bateria degradada</strong>. Outras vezes é o primeiro sinal de um problema de hardware que, tratado cedo, sai bem mais em conta.</p>
      <p>Neste guia você vê as causas mais comuns da lentidão, o que dá para verificar com segurança e quando vale procurar a <strong>SUNCELL</strong> para o diagnóstico gratuito.</p>
      <h2>As causas mais comuns de celular lento e travando</h2>
      <ul>
        <li><strong>Armazenamento quase cheio:</strong> com menos de 10% de espaço livre, o sistema perde fôlego e os aplicativos começam a travar e fechar sozinhos.</li>
        <li><strong>Sistema e aplicativos desatualizados:</strong> atualizações corrigem falhas de desempenho; adiar por meses acumula lentidão e incompatibilidades.</li>
        <li><strong>Bateria degradada:</strong> iPhone e Android reduzem o desempenho quando a bateria está fraca, para evitar desligamentos inesperados.</li>
        <li><strong>Aplicativo problemático:</strong> um único app mal otimizado pode consumir memória e bateria em segundo plano e travar o aparelho inteiro.</li>
        <li><strong>Superaquecimento:</strong> calor constante, de sol, capa grossa ou esforço contínuo, faz o processador reduzir a velocidade para se proteger.</li>
        <li><strong>Desgaste de hardware:</strong> em aparelhos com anos de uso ou que já caíram e molharam, a lentidão pode vir de memória interna ou placa começando a falhar.</li>
      </ul>
      <h2>O que verificar antes de levar para a assistência</h2>
      <p>Confira o <strong>espaço livre</strong> nas configurações e apague vídeos duplicados e aplicativos que não usa mais. <strong>Atualize o sistema e os aplicativos</strong> pelas lojas oficiais. Reinicie o aparelho, algo que muita gente passa semanas sem fazer. E observe <strong>quando o travamento acontece</strong>: só em um aplicativo, só quando esquenta ou o tempo todo? Essa informação acelera muito o diagnóstico.</p>
      <p>Evite instalar aplicativos de limpeza ou aceleradores de origem duvidosa: eles costumam consumir mais recursos do que economizam e podem trazer anúncios invasivos e riscos para os seus dados.</p>
      <h2>Quando a lentidão é sinal de problema maior</h2>
      <p>Procure avaliação técnica se o celular <strong>trava na tela inicial, reinicia sozinho, esquenta parado, perde carga muito rápido junto com a lentidão</strong> ou se os travamentos começaram depois de uma queda ou de contato com água. Esses sintomas apontam para bateria no fim da vida, oxidação interna ou falha de hardware, situações em que insistir no uso pode agravar o dano e colocar seus dados em risco.</p>
      <h2>Como funciona o diagnóstico na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o aparelho passa por testes de armazenamento, sistema, bateria, temperatura e hardware. O <strong>diagnóstico é gratuito</strong>: você descobre se o caso se resolve com limpeza e atualização de software, troca de bateria ou reparo de componente, e só autoriza o serviço conhecendo o orçamento e a garantia. Nada é formatado nem apagado sem a sua autorização.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>Seu celular está travando, lento ou esquentando demais? Chame a SUNCELL no WhatsApp, informe a marca e o modelo e conte quando os travamentos acontecem. A gente orienta os primeiros testes e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  }
  ,
  "celular-nao-carrega-em-curitiba": {
    slug: "celular-nao-carrega-em-curitiba",
    title: "Celular Não Carrega em Curitiba: Cabo, Bateria, Placa ou Software?",
    metaDescription: "Celular não carrega, carrega lento, só carrega em uma posição ou parou de carregar em Curitiba? Veja as causas além do conector e onde fazer o diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "23 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-celular-nao-carrega-curitiba.svg",
    summary: "Guia completo sobre celular que não carrega em Curitiba: cabo e fonte, sujeira na entrada, bateria no fim da vida, circuito de carga, placa e software, com diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Celular Não Carrega", "Carga Lenta", "Circuito de Carga", "Assistência Técnica Curitiba"],
    faq: [
      { question: "Onde levar o celular que não carrega em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Celular não carrega é sempre problema no conector?", answer: "Não. O conector é uma causa comum, mas cabo e fonte com defeito, sujeira acumulada na entrada, bateria no fim da vida, falha no circuito de carga da placa e até erro de software produzem o mesmo sintoma. Só o teste com instrumentos mostra qual é o seu caso." },
      { question: "Por que o celular carrega muito lento?", answer: "Carga lenta costuma vir de cabo ou fonte fracos ou danificados, sujeira no conector, bateria degradada ou o aparelho esquentando durante a carga. Se com um carregador de boa qualidade continua lento, vale fazer o diagnóstico." },
      { question: "Posso limpar a entrada de carga com palito ou agulha?", answer: "Objetos de metal podem entortar ou quebrar os contatos internos e transformar sujeira simples em troca de conector. Não force nada dentro da entrada: a limpeza técnica é feita com ferramentas adequadas e sem custo no diagnóstico." },
      { question: "Quanto custa consertar um celular que não carrega?", answer: "Depende da causa encontrada, por isso o diagnóstico é gratuito: a equipe testa cabo, conector, bateria e placa, apresenta o orçamento e a garantia antes de qualquer serviço, sem compromisso." }
    ],
    contentHtml: `
      <h2>Celular não carrega nem sempre é o conector</h2>
      <p>Você pluga o carregador e nada acontece, a porcentagem sobe devagar demais ou o celular <strong>só carrega segurando o cabo em uma posição</strong>. A primeira suspeita costuma ser o conector de carga, e muitas vezes é ele mesmo. Mas o sintoma de <strong>celular que não carrega</strong> também aparece com cabo rompido por dentro, fonte fraca, sujeira compactada na entrada, bateria no fim da vida, falha no circuito de carga da placa e até erro de software depois de uma atualização.</p>
      <p>Neste guia você entende cada causa, o que testar com segurança em casa e quando procurar a <strong>SUNCELL</strong> para o diagnóstico gratuito. Se o seu caso é folga ou mau contato visível no plugue, veja também nosso guia específico sobre conector de carga.</p>
      <h2>As causas mais comuns de celular que não carrega</h2>
      <ul>
        <li><strong>Cabo ou fonte com defeito:</strong> cabo rompido internamente e fonte de baixa qualidade são a causa mais simples e a mais esquecida; teste sempre com outro conjunto confiável.</li>
        <li><strong>Sujeira na entrada de carga:</strong> fiapos de bolso e poeira compactados impedem o plugue de encaixar até o fim e cortam o contato.</li>
        <li><strong>Conector desgastado ou quebrado:</strong> anos de encaixes, puxões no cabo e oxidação afrouxam ou danificam os contatos internos.</li>
        <li><strong>Bateria no fim da vida:</strong> bateria degradada pode recusar carga, carregar muito lento ou desligar logo depois de sair da tomada.</li>
        <li><strong>Circuito de carga e placa:</strong> quedas, contato com água e carregadores ruins podem danificar o circuito que gerencia a energia na placa.</li>
        <li><strong>Software:</strong> depois de atualizações ou travamentos, o sistema pode parar de reconhecer a carga até ser reiniciado ou reparado.</li>
      </ul>
      <h2>Testes seguros que você pode fazer</h2>
      <p>Troque <strong>cabo e fonte por um conjunto de boa qualidade</strong> e teste em outra tomada. Reinicie o aparelho. Observe com uma lanterna se há <strong>sujeira visível na entrada</strong>, sem enfiar objeto nenhum nela. Anote o comportamento: não reconhece o cabo, reconhece e para, carrega lento ou só carrega desligado? Cada comportamento aponta para uma causa, e essa informação acelera o diagnóstico.</p>
      <p>Evite forçar o plugue em ângulos, usar carregadores muito baratos sem proteção e continuar usando o celular com a entrada oxidada depois de molhar: o mau contato gera calor e pode danificar a placa, encarecendo um reparo que era simples.</p>
      <h2>Quando procurar assistência</h2>
      <p>Procure avaliação técnica se o celular <strong>não carrega com nenhum carregador, esquenta na entrada, mostra aviso de umidade sem ter molhado, carrega só em uma posição</strong> ou se o problema começou depois de queda ou contato com água. Nesses casos, insistir pode transformar sujeira ou conector em dano de placa e colocar seus dados em risco se a bateria zerar de vez.</p>
      <h2>Como funciona o diagnóstico na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o aparelho é testado com instrumentos que medem a corrente de carga e avaliam cabo, conector, bateria e circuito de carga, um por um. O <strong>diagnóstico é gratuito</strong>: você descobre a causa real e só autoriza o serviço conhecendo o orçamento e a garantia. Nada é trocado por tentativa.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>Seu celular não carrega, carrega lento ou só carrega em uma posição? Chame a SUNCELL no WhatsApp, informe a marca e o modelo e conte como o problema aparece. A gente orienta os primeiros testes e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  },
  "troca-de-vidro-traseiro-de-celular-em-curitiba": {
    slug: "troca-de-vidro-traseiro-de-celular-em-curitiba",
    title: "Troca de Vidro Traseiro de Celular em Curitiba: Tampa Trincada Tem Conserto",
    metaDescription: "Vidro traseiro do celular trincado ou tampa traseira quebrada em Curitiba? Veja os riscos de continuar usando, como funciona a troca e onde fazer com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "23 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-troca-de-vidro-traseiro-curitiba.svg",
    summary: "Guia completo sobre troca de vidro traseiro de celular em Curitiba: riscos da tampa trincada para a bateria, a câmera e a vedação, diferença entre vidro e tampa completa e diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Troca de Vidro Traseiro", "Tampa Traseira Quebrada", "Conserto de Celular", "Assistência Técnica Curitiba"],
    faq: [
      { question: "Onde trocar o vidro traseiro do celular em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Vidro traseiro trincado é só estética?", answer: "Não. A trinca solta fragmentos, corta a mão, perde a vedação contra poeira e respingos e expõe a bateria e os componentes internos a impactos e umidade. Quanto mais a trinca se espalha, maior o risco para o restante do aparelho." },
      { question: "Troca só o vidro ou a tampa traseira inteira?", answer: "Depende do modelo e da extensão do dano. Em alguns aparelhos troca-se apenas o vidro traseiro; em outros, a peça é a tampa completa, que já inclui a área das câmeras. O diagnóstico confirma a peça correta para o seu modelo." },
      { question: "A troca do vidro traseiro apaga meus dados?", answer: "Não. Fotos, conversas e aplicativos ficam na memória interna do aparelho, que não é mexida nesse reparo. Mesmo assim, manter o backup atualizado é sempre recomendado." },
      { question: "Quanto custa trocar o vidro traseiro do celular?", answer: "O valor depende do modelo e da peça, por isso o diagnóstico é gratuito: a equipe confirma o dano, a peça certa e apresenta o orçamento e a garantia antes de qualquer serviço, sem compromisso." }
    ],
    contentHtml: `
      <h2>Vidro traseiro trincado não é só estética</h2>
      <p>O celular caiu de costas, a tela ficou intacta e muita gente segue usando com a <strong>tampa traseira toda trincada</strong>. O problema é que o vidro traseiro faz parte da proteção do aparelho: trincado, ele <strong>solta fragmentos, machuca a mão, perde a vedação contra poeira e respingos</strong> e deixa bateria, câmera e placa expostos ao próximo impacto e à umidade do dia a dia.</p>
      <p>Neste guia você entende os riscos de adiar a <strong>troca de vidro traseiro</strong>, a diferença entre trocar só o vidro ou a tampa completa e como funciona o reparo na <strong>SUNCELL</strong>.</p>
      <h2>O que a tampa traseira quebrada pode causar</h2>
      <ul>
        <li><strong>Cortes e fragmentos:</strong> o vidro continua quebrando aos poucos e solta lascas nas bordas e no bolso.</li>
        <li><strong>Perda da vedação:</strong> poeira e respingos que antes ficavam do lado de fora passam a entrar pelas trincas.</li>
        <li><strong>Dano à bateria:</strong> sem a proteção rígida da tampa, um novo impacto atinge direto a parte traseira do aparelho, onde fica a bateria.</li>
        <li><strong>Câmera desprotegida:</strong> em muitos modelos o vidro traseiro cobre também a área das lentes; trinca ali vira foto embaçada e lente riscada.</li>
        <li><strong>Desvalorização:</strong> tampa quebrada derruba o valor de revenda e de troca do aparelho, mesmo com a tela perfeita.</li>
      </ul>
      <h2>Vidro traseiro ou tampa completa: qual é o seu caso?</h2>
      <p>Em parte dos modelos, o <strong>vidro traseiro é uma peça separada</strong> e pode ser substituído sozinho. Em outros, vidro, moldura e área das câmeras formam a <strong>tampa traseira completa</strong>. Também há aparelhos com traseira em plástico ou metal, que amassam em vez de trincar e pedem outra avaliação. Por isso o diagnóstico confirma o modelo exato e a peça correta antes do orçamento: chame no WhatsApp informando marca e modelo para verificarmos a disponibilidade.</p>
      <h2>Enquanto não troca: cuidados básicos</h2>
      <p>Use uma <strong>capa que cubra bem as bordas</strong> para conter os fragmentos e proteger a mão. Evite praia, piscina e chuva com o aparelho trincado, porque a vedação já era. E não tente colar o vidro com cola comum: o produto pode escorrer para dentro, manchar a área da câmera e dificultar a troca depois.</p>
      <h2>Como funciona a troca na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o aparelho passa por avaliação do dano e dos componentes ao redor da tampa, como câmera e bateria, antes da troca. O <strong>diagnóstico é gratuito</strong> e o orçamento, com as condições de garantia, é apresentado antes de você autorizar o serviço. Se a queda também afetou tela, câmera ou outro componente, você fica sabendo na mesma avaliação e decide tudo de uma vez, sem surpresa.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>O vidro traseiro do seu celular trincou ou a tampa está quebrada? Chame a SUNCELL no WhatsApp, informe a marca e o modelo e, se puder, mande uma foto do dano. A gente confirma a peça e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  }
  ,
  "celular-sem-som-em-curitiba": {
    slug: "celular-sem-som-em-curitiba",
    title: "Celular Sem Som em Curitiba: Alto-Falante, Microfone e Áudio de Ligação",
    metaDescription: "Celular sem som, áudio de ligação baixo, microfone que ninguém ouve ou alto-falante chiando em Curitiba? Veja as causas e onde fazer o diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "25 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-celular-sem-som-curitiba.svg",
    summary: "Guia completo sobre celular sem som em Curitiba: sujeira nas saídas, alto-falante danificado, microfone, auricular de ligação, oxidação e software, com diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Celular Sem Som", "Alto-Falante", "Microfone de Celular", "Assistência Técnica Curitiba"],
    faq: [
      { question: "Onde levar o celular sem som em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Celular sem som é sempre alto-falante queimado?", answer: "Não. Sujeira nas saídas de som, modo silencioso ou Não Perturbe, fone Bluetooth conectado, oxidação depois de contato com água e erro de software produzem o mesmo sintoma. O diagnóstico testa cada saída e cada microfone separadamente." },
      { question: "Por que ouvem minha voz baixa ou picotando nas ligações?", answer: "Geralmente é sujeira ou dano no microfone principal, que fica na parte de baixo do aparelho, ou problema no microfone de redução de ruído. Capa mal encaixada também pode abafar o microfone." },
      { question: "Posso limpar a saída de som com agulha ou palito?", answer: "Não. Objetos pontiagudos furam a telinha de proteção e empurram a sujeira para dentro, danificando o alto-falante. A limpeza técnica usa ferramentas adequadas e faz parte do diagnóstico gratuito." },
      { question: "Quanto custa consertar o som do celular?", answer: "Depende da causa encontrada, por isso o diagnóstico é gratuito: a equipe testa alto-falante, auricular, microfones e placa, apresenta o orçamento e a garantia antes de qualquer serviço, sem compromisso." }
    ],
    contentHtml: `
      <h2>Celular sem som: qual parte do áudio falhou?</h2>
      <p>O celular tem <strong>vários caminhos de áudio</strong>: o alto-falante de mídia, o auricular que você encosta no ouvido nas ligações, o viva-voz e dois ou mais microfones. Quando um deles falha, os sintomas são diferentes: <strong>vídeo sem som, ligação baixa, a outra pessoa não te ouve, áudio chiando ou distorcido</strong>. Identificar qual caminho falhou é o primeiro passo do conserto certo.</p>
      <p>Neste guia você entende as causas de cada sintoma, os testes seguros que pode fazer e quando procurar a <strong>SUNCELL</strong> para o diagnóstico gratuito.</p>
      <h2>Causas mais comuns por sintoma</h2>
      <ul>
        <li><strong>Nada sai som nenhum:</strong> modo silencioso, volume de mídia zerado, fone ou caixa Bluetooth conectados sem você perceber, ou falha geral de software.</li>
        <li><strong>Mídia sem som, ligação normal:</strong> alto-falante principal danificado, sujo ou oxidado.</li>
        <li><strong>Ligação baixa ou abafada:</strong> auricular de ligação obstruído por sujeira ou película mal aplicada cobrindo a saída.</li>
        <li><strong>Ninguém te ouve:</strong> microfone principal sujo ou danificado, capa abafando a entrada ou microfone de redução de ruído com defeito.</li>
        <li><strong>Som chiando ou distorcendo:</strong> alto-falante com a membrana rompida, comum depois de queda ou contato com água.</li>
        <li><strong>Som falhou depois de molhar:</strong> oxidação nos contatos do alto-falante e dos microfones; quanto antes avaliar, melhor.</li>
      </ul>
      <h2>Testes seguros que você pode fazer</h2>
      <p>Confira os <strong>volumes de mídia, ligação e toque</strong> separadamente nas configurações. Desligue o Bluetooth e teste de novo. Grave um <strong>áudio no gravador de voz</strong> e ouça: se a sua voz sai baixa ou picotando, o problema está no microfone. Teste uma ligação comum e outra no viva-voz: se só um dos dois falha, você já sabe qual saída está com problema. Reinicie o aparelho para descartar travamento de software.</p>
      <p>Evite enfiar objetos nas saídas, soprar com força ou usar secador quente: calor e pressão danificam a membrana do alto-falante e as telinhas de proteção contra poeira.</p>
      <h2>Quando procurar assistência</h2>
      <p>Procure avaliação técnica se o som <strong>não volta com os testes, chia ou distorce, a ligação continua baixa, ninguém te ouve</strong> ou se a falha começou depois de queda ou contato com água. Na bancada, cada alto-falante e microfone é testado separadamente e a placa é verificada quando nenhum componente explica a falha.</p>
      <h2>Como funciona o diagnóstico na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o aparelho passa por testes de áudio completos: alto-falante, auricular, microfones, limpeza técnica das saídas e verificação de oxidação. O <strong>diagnóstico é gratuito</strong>: você descobre a causa real e só autoriza o serviço conhecendo o orçamento e a garantia. Nada é trocado por tentativa.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>Seu celular ficou sem som, com a ligação baixa ou ninguém te ouve nas chamadas? Chame a SUNCELL no WhatsApp, informe a marca e o modelo e conte qual som falhou. A gente orienta os primeiros testes e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  },
  "troca-de-tela-de-samsung-em-curitiba": {
    slug: "troca-de-tela-de-samsung-em-curitiba",
    title: "Troca de Tela de Samsung em Curitiba: Galaxy Quebrado, Mancha e Touch Falhando",
    metaDescription: "Tela de Samsung Galaxy quebrada, com mancha roxa ou preta, linhas verdes ou touch falhando em Curitiba? Veja os tipos de tela, os sinais e onde trocar com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "25 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-troca-de-tela-samsung-curitiba.svg",
    summary: "Guia completo sobre troca de tela de Samsung em Curitiba: diferença entre vidro quebrado e display danificado, manchas e linhas na tela AMOLED, tipos de peça e diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Troca de Tela Samsung", "Tela Galaxy Quebrada", "Display AMOLED", "Assistência Técnica Curitiba"],
    faq: [
      { question: "Onde trocar a tela do Samsung em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Quebrou só o vidro do meu Galaxy. Precisa trocar a tela inteira?", answer: "Depende do modelo e do dano. Em muitos Galaxy o vidro e o display são uma peça única; em outros casos dá para avaliar a troca só do vidro. O diagnóstico confirma o que o seu aparelho precisa antes do orçamento." },
      { question: "O que é a mancha roxa ou preta que está crescendo na tela?", answer: "É sinal de display AMOLED danificado por dentro, geralmente depois de queda ou pressão. A mancha tende a se espalhar com o uso até a tela apagar de vez, por isso vale fazer backup e procurar avaliação logo." },
      { question: "A troca de tela apaga meus dados?", answer: "Não. Fotos, conversas e aplicativos ficam na memória interna do aparelho, que não é apagada na troca da tela. Mesmo assim, se a tela ainda responde, fazer backup antes é sempre recomendado." },
      { question: "Quanto custa trocar a tela de um Samsung?", answer: "O valor depende do modelo do Galaxy e do tipo de tela, por isso o diagnóstico é gratuito: a equipe confirma o dano, as opções de peça e apresenta o orçamento e a garantia antes de qualquer serviço, sem compromisso." }
    ],
    contentHtml: `
      <h2>Tela de Samsung quebrada: vidro ou display?</h2>
      <p>Nos aparelhos <strong>Samsung Galaxy</strong>, a tela reúne vidro, camada de toque e display em um conjunto. Por isso uma queda pode gerar situações bem diferentes: <strong>só o vidro trincado com a imagem perfeita, manchas roxas ou pretas crescendo, linhas verdes na tela, touch falhando em uma faixa</strong> ou a tela apagada com o celular ainda vibrando e tocando. Cada caso pede uma avaliação própria.</p>
      <p>Neste guia você entende os sinais de cada dano, os tipos de tela usados na troca e como funciona o reparo na <strong>SUNCELL</strong>. Para a visão geral de todas as marcas, veja também nosso guia de troca de tela de celular em Curitiba.</p>
      <h2>Sinais de que o display do Galaxy foi atingido</h2>
      <ul>
        <li><strong>Mancha roxa, rosa ou preta crescendo:</strong> dano interno do display AMOLED; tende a se espalhar até apagar a tela.</li>
        <li><strong>Linhas verdes ou brancas:</strong> falha nos contatos ou no painel depois de queda ou pressão, como sentar com o celular no bolso.</li>
        <li><strong>Touch falhando em faixas:</strong> a camada de toque foi atingida mesmo sem trinca visível no vidro.</li>
        <li><strong>Tela piscando ou com brilho estranho:</strong> dano progressivo do painel, comum depois de contato com água.</li>
        <li><strong>Tela apagada, celular funcionando:</strong> você ouve notificações e sente vibração, mas o display não acende mais.</li>
      </ul>
      <h2>Tipos de tela na hora da troca</h2>
      <p>Para muitos modelos Galaxy existem <strong>opções de peça com características diferentes</strong> de brilho, cores e sensibilidade do toque, incluindo telas com tecnologia AMOLED, como a original, e alternativas compatíveis. A escolha depende do modelo, do uso que você faz do aparelho e do seu orçamento. No diagnóstico, a equipe explica as opções disponíveis para o seu modelo, com as diferenças de cada uma, antes de você decidir.</p>
      <p>Desconfie de orçamento fechado por mensagem sem ver o aparelho: sem confirmar modelo exato e extensão do dano, ninguém sabe se o seu caso é só vidro, tela completa ou se a queda afetou também a estrutura.</p>
      <h2>Enquanto não troca: proteja seus dados</h2>
      <p>Se a tela ainda responde, <strong>faça backup das fotos e conversas agora</strong>: mancha e falha de touch costumam piorar. Se o touch parou em uma faixa, tente girar a tela para alcançar os botões. Evite continuar pressionando um vidro muito trincado, que pode cortar o dedo e danificar ainda mais o display por baixo.</p>
      <h2>Como funciona a troca na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o Galaxy passa por avaliação do vidro, do display, do toque e da estrutura antes da troca. Depois do reparo, a tela nova é testada em brilho, cores, toque em toda a superfície e sensores. O <strong>diagnóstico é gratuito</strong> e o orçamento, com as condições de garantia, é apresentado antes de você autorizar o serviço.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>A tela do seu Samsung quebrou, manchou ou o touch está falhando? Chame a SUNCELL no WhatsApp, informe o modelo do Galaxy e, se puder, mande uma foto da tela. A gente orienta o backup e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  }
  ,
  "troca-de-tela-de-xiaomi-em-curitiba": {
    slug: "troca-de-tela-de-xiaomi-em-curitiba",
    title: "Troca de Tela de Xiaomi em Curitiba: Redmi e Poco com Vidro Quebrado ou Touch Falhando",
    metaDescription: "Tela de Xiaomi, Redmi ou Poco quebrada, com manchas, linhas ou touch falhando em Curitiba? Veja a diferença entre vidro e display, os tipos de peça e onde trocar com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "27 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-troca-de-tela-xiaomi-curitiba.svg",
    summary: "Guia completo sobre troca de tela de Xiaomi em Curitiba: vidro quebrado x display danificado, touch falhando, manchas e linhas, tipos de peça para Redmi, Poco e linha Xiaomi, com diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Troca de Tela Xiaomi", "Tela Redmi Quebrada", "Tela Poco", "Assistência Técnica Curitiba"],
    faq: [
      { question: "Onde trocar a tela do Xiaomi em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Quebrou só o vidro do meu Redmi. Precisa trocar a tela inteira?", answer: "Depende do modelo e do dano. Em muitos aparelhos Xiaomi, Redmi e Poco o vidro, o toque e o display formam um conjunto; em outros casos dá para avaliar a troca só do vidro. O diagnóstico confirma o que o seu aparelho precisa antes do orçamento." },
      { question: "Por que o touch do meu Xiaomi falha só em uma parte da tela?", answer: "Geralmente a camada de toque foi atingida na queda, mesmo sem trinca grande no vidro. Também pode ser inchaço da bateria pressionando a tela por dentro; nos dois casos a avaliação na bancada identifica a causa." },
      { question: "A troca de tela apaga meus dados?", answer: "Não. Fotos, conversas e aplicativos ficam na memória interna do aparelho, que não é apagada na troca da tela. Mesmo assim, se a tela ainda responde, fazer backup antes é sempre recomendado." },
      { question: "Quanto custa trocar a tela de um Xiaomi?", answer: "O valor depende do modelo (Xiaomi, Redmi ou Poco) e do tipo de tela, por isso o diagnóstico é gratuito: a equipe confirma o dano, as opções de peça e apresenta o orçamento e a garantia antes de qualquer serviço, sem compromisso." }
    ],
    contentHtml: `
      <h2>Tela de Xiaomi quebrada: vidro ou display?</h2>
      <p>Nos aparelhos <strong>Xiaomi, Redmi e Poco</strong>, a tela reúne vidro, camada de toque e display. Uma queda pode gerar situações bem diferentes: <strong>só o vidro trincado com a imagem perfeita, manchas escuras crescendo, linhas coloridas, touch falhando em uma faixa</strong> ou a tela apagada com o celular ainda vibrando e tocando. Cada caso pede uma avaliação própria antes de qualquer troca.</p>
      <p>Neste guia você entende os sinais de cada dano, os tipos de tela usados na troca e como funciona o reparo na <strong>SUNCELL</strong>. Para a visão geral de todas as marcas, veja também nosso guia de troca de tela de celular em Curitiba e o guia de conserto de Xiaomi em Curitiba.</p>
      <h2>Sinais de que o display do Xiaomi foi atingido</h2>
      <ul>
        <li><strong>Mancha escura ou colorida crescendo:</strong> dano interno do display; tende a se espalhar até apagar a tela.</li>
        <li><strong>Linhas verticais ou horizontais:</strong> falha nos contatos ou no painel depois de queda ou pressão, como sentar com o celular no bolso.</li>
        <li><strong>Touch falhando em faixas ou digitando sozinho:</strong> a camada de toque foi atingida, mesmo sem trinca visível no vidro.</li>
        <li><strong>Tela piscando ou com brilho irregular:</strong> dano progressivo do painel, comum depois de contato com água.</li>
        <li><strong>Tela apagada, celular funcionando:</strong> você ouve notificações e sente vibração, mas o display não acende mais.</li>
        <li><strong>Tela levantando na lateral:</strong> pode ser bateria inchada pressionando o conjunto por dentro; pare de usar e procure avaliação.</li>
      </ul>
      <h2>Tipos de tela na hora da troca</h2>
      <p>Para muitos modelos Xiaomi, Redmi e Poco existem <strong>opções de peça com características diferentes</strong> de brilho, cores e sensibilidade do toque, incluindo telas com a mesma tecnologia do painel original e alternativas compatíveis. A escolha depende do modelo, do uso que você faz do aparelho e do seu orçamento. No diagnóstico, a equipe explica as opções disponíveis para o seu modelo, com as diferenças de cada uma, antes de você decidir.</p>
      <p>Desconfie de orçamento fechado por mensagem sem ver o aparelho: sem confirmar o modelo exato e a extensão do dano, ninguém sabe se o seu caso é só vidro, tela completa ou se a queda afetou também a estrutura e a bateria.</p>
      <h2>Enquanto não troca: proteja seus dados</h2>
      <p>Se a tela ainda responde, <strong>faça backup das fotos e conversas agora</strong>: mancha e falha de touch costumam piorar. Se o touch parou em uma faixa, tente girar a tela para alcançar os botões. Evite continuar pressionando um vidro muito trincado, que pode cortar o dedo e danificar ainda mais o display por baixo.</p>
      <h2>Como funciona a troca na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o Xiaomi passa por avaliação do vidro, do display, do toque, da bateria e da estrutura antes da troca. Depois do reparo, a tela nova é testada em brilho, cores, toque em toda a superfície e sensores. O <strong>diagnóstico é gratuito</strong> e o orçamento, com as condições de garantia, é apresentado antes de você autorizar o serviço.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>A tela do seu Xiaomi, Redmi ou Poco quebrou, manchou ou o touch está falhando? Chame a SUNCELL no WhatsApp, informe o modelo e, se puder, mande uma foto da tela. A gente orienta o backup e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  },
  "celular-com-tela-preta-em-curitiba": {
    slug: "celular-com-tela-preta-em-curitiba",
    title: "Celular com Tela Preta em Curitiba: Apagou, Mas Vibra e Toca? Veja as Causas",
    metaDescription: "Celular com tela preta ou apagada, mas que vibra, toca e recebe notificações em Curitiba? Veja as causas em display, conector, bateria, placa e software, e onde fazer o diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "27 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-celular-tela-preta-curitiba.svg",
    summary: "Guia completo sobre celular com tela preta em Curitiba: aparelho ligando, vibrando e tocando sem imagem; causas em display, conector interno, bateria, placa e software, com diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Celular Tela Preta", "Tela Apagada", "Display de Celular", "Assistência Técnica Curitiba"],
    faq: [
      { question: "Onde levar o celular com tela preta em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Meu celular vibra e toca, mas a tela está preta. O que pode ser?", answer: "Na maioria dos casos o aparelho está ligado e o problema está no display, no conector interno da tela solto ou danificado depois de uma queda, ou na iluminação do painel. Também pode ser bateria ou placa; o diagnóstico testa cada hipótese na bancada." },
      { question: "Tela preta depois de queda sempre significa trocar a tela?", answer: "Não sempre. Às vezes o conector da tela apenas se soltou com o impacto e volta a funcionar após a reconexão e os testes. Quando o painel quebrou por dentro, aí sim a troca da tela é o caminho; o diagnóstico confirma antes do orçamento." },
      { question: "Vou perder minhas fotos e conversas com a tela preta?", answer: "Na maioria dos casos não: os dados ficam na memória interna e o aparelho continua funcionando por trás da tela apagada. Depois do reparo da imagem, tudo volta a aparecer. Evite tentar formatar o aparelho às cegas, pois isso sim apaga os dados." },
      { question: "Quanto custa consertar o celular com tela preta?", answer: "Depende da causa encontrada, por isso o diagnóstico é gratuito: a equipe testa display, conector, bateria, placa e software, apresenta o orçamento e a garantia antes de qualquer serviço, sem compromisso." }
    ],
    contentHtml: `
      <h2>Tela preta, mas o celular está vivo: o que isso significa?</h2>
      <p>Um dos defeitos mais confusos é o <strong>celular com a tela preta que continua funcionando</strong>: ele <strong>vibra, toca, recebe notificações, o alarme dispara</strong> e, ao ligar para ele, chama normalmente — só não aparece imagem nenhuma. Isso indica que o aparelho está ligado e que a falha está no caminho da imagem: <strong>display, conector interno da tela, iluminação do painel</strong> ou, em alguns casos, bateria, placa e software.</p>
      <p>Neste guia você entende as causas mais comuns, os testes seguros que pode fazer e quando procurar a <strong>SUNCELL</strong> para o diagnóstico gratuito.</p>
      <h2>Causas mais comuns da tela preta</h2>
      <ul>
        <li><strong>Display danificado por dentro:</strong> queda ou pressão pode quebrar o painel sem trincar o vidro por fora; a imagem some de uma vez ou depois de manchas e linhas.</li>
        <li><strong>Conector da tela solto:</strong> o impacto desloca o conector interno que liga a tela à placa; o aparelho funciona, mas sem imagem.</li>
        <li><strong>Iluminação do painel queimada:</strong> a imagem até existe, mas sem brilho; em ambiente bem claro ou com uma lanterna apontada, às vezes dá para enxergar algo bem fraco.</li>
        <li><strong>Bateria esgotada ou com defeito:</strong> o celular desliga por falta de carga real, mesmo mostrando carga antes; nesses casos ele não vibra nem toca de forma consistente.</li>
        <li><strong>Falha de placa:</strong> o circuito que alimenta a tela pode ser atingido por oxidação depois de contato com água ou por impacto forte.</li>
        <li><strong>Erro de software:</strong> atualização interrompida ou travamento profundo deixa a tela apagada até uma reinicialização forçada.</li>
      </ul>
      <h2>Testes seguros que você pode fazer</h2>
      <p>Primeiro, <strong>ligue para o seu número de outro telefone</strong>: se chamar e o aparelho vibrar ou tocar, ele está ligado e o problema é de imagem. Deixe carregando por <strong>30 minutos com cabo e fonte confiáveis</strong> e tente ligar de novo. Faça a <strong>reinicialização forçada</strong> indicada para a sua marca (geralmente segurar o botão de ligar por 10 a 20 segundos, às vezes combinado com o volume). Aponte uma lanterna bem perto da tela: se enxergar uma imagem bem fraquinha, a falha é na iluminação do painel.</p>
      <p>Evite formatar o aparelho às cegas por combinações de botões, abrir o celular em casa ou insistir em carregadores de procedência duvidosa: essas tentativas podem apagar seus dados ou agravar um problema simples de conector.</p>
      <h2>Quando procurar assistência</h2>
      <p>Procure avaliação técnica se a tela <strong>continua preta depois da carga e da reinicialização forçada</strong>, se o problema começou depois de queda, pressão ou contato com água, ou se a imagem vinha apresentando manchas e linhas antes de apagar. Na bancada, o display é testado com uma tela de teste, o conector é verificado e bateria e placa são medidas antes de qualquer troca de peça.</p>
      <h2>Como funciona o diagnóstico na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o aparelho passa por testes de display, conector, bateria, placa e software, nessa ordem, para encontrar a causa real da tela preta. O <strong>diagnóstico é gratuito</strong>: você descobre o que aconteceu e só autoriza o serviço conhecendo o orçamento e a garantia. Nada é trocado por tentativa e seus dados são preservados sempre que o aparelho permite.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>Seu celular ficou com a tela preta, mas continua vibrando e tocando? Chame a SUNCELL no WhatsApp, informe a marca e o modelo e conte o que aconteceu antes de apagar. A gente orienta os primeiros testes e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  }
  ,
  "troca-de-bateria-de-xiaomi-em-curitiba": {
    slug: "troca-de-bateria-de-xiaomi-em-curitiba",
    title: "Troca de Bateria de Xiaomi em Curitiba: Redmi e Poco Descarregando Rápido ou Inchando",
    metaDescription: "Bateria de Xiaomi, Redmi ou Poco descarregando rápido, desligando sozinha ou inchando em Curitiba? Veja os sinais, os riscos de adiar a troca e onde trocar com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "28 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-troca-de-bateria-xiaomi-curitiba.svg",
    summary: "Guia completo sobre troca de bateria de Xiaomi em Curitiba: descarga rápida, desligamentos, porcentagem pulando, bateria inchada levantando a tela ou a tampa, riscos e como funciona a troca com diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Troca de Bateria Xiaomi", "Bateria Redmi", "Bateria Poco Inchada", "Assistência Técnica Curitiba"],
    faq: [
      { question: "Onde trocar a bateria do Xiaomi em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Quais os sinais de que a bateria do meu Redmi ou Poco precisa trocar?", answer: "Descarga muito rápida, desligar sozinho mesmo com carga, porcentagem pulando de uma hora para outra, demora para carregar, aparelho esquentando ao carregar e, o mais grave, bateria inchada levantando a tela ou a tampa traseira." },
      { question: "Bateria inchada é perigoso continuar usando?", answer: "Sim. A bateria inchada pode danificar a tela por dentro, rachar a tampa e representa risco de segurança. O ideal é parar de carregar o aparelho, não pressionar a parte inchada e procurar a assistência o quanto antes." },
      { question: "A troca de bateria apaga meus dados?", answer: "Não. Fotos, conversas e aplicativos ficam na memória interna do aparelho, que não é apagada na troca da bateria. Mesmo assim, fazer backup antes é sempre recomendado quando o aparelho ainda liga." },
      { question: "Quanto custa trocar a bateria de um Xiaomi?", answer: "O valor depende do modelo (Xiaomi, Redmi ou Poco) e da bateria indicada para ele, por isso o diagnóstico é gratuito: a equipe confirma o estado da bateria atual, apresenta o orçamento e a garantia antes de qualquer serviço, sem compromisso." }
    ],
    contentHtml: `
      <h2>Bateria de Xiaomi no fim da vida: como reconhecer</h2>
      <p>Com o tempo e os ciclos de carga, a bateria de qualquer <strong>Xiaomi, Redmi ou Poco</strong> perde capacidade. O problema é que muita gente confunde bateria gasta com defeito de tela, de carregador ou de software — e troca a peça errada. <strong>Descarga rápida, desligamentos inesperados, porcentagem que pula e aquecimento ao carregar</strong> são os sinais clássicos de que a bateria chegou ao limite.</p>
      <p>Neste guia você aprende a identificar cada sinal, entende os riscos de adiar a troca e como funciona o serviço na <strong>SUNCELL</strong>. Para a visão geral de todas as marcas, veja também nosso guia de troca de bateria de celular em Curitiba.</p>
      <h2>Sinais de bateria gasta em Xiaomi, Redmi e Poco</h2>
      <ul>
        <li><strong>Descarga rápida:</strong> o celular sai de manhã com 100% e não chega ao fim da tarde, mesmo com o mesmo uso de sempre.</li>
        <li><strong>Desliga sozinho com carga:</strong> apaga com 20% ou 30% no visor e só volta a ligar no carregador.</li>
        <li><strong>Porcentagem pulando:</strong> a carga cai de 60% para 30% em minutos ou sobe de forma estranha ao conectar o cabo.</li>
        <li><strong>Demora para carregar ou não completa:</strong> fica horas no carregador e não chega a 100%, ou esquenta demais no processo.</li>
        <li><strong>Bateria inchada:</strong> a tela ou a tampa traseira começam a levantar e aparece uma fresta na lateral; é o sinal mais urgente de todos.</li>
        <li><strong>Travamentos e lentidão:</strong> com a bateria fraca, o aparelho reduz o desempenho para não desligar, e tudo fica mais lento.</li>
      </ul>
      <h2>Por que não adiar a troca</h2>
      <p>Além do incômodo de viver preso ao carregador, a bateria gasta pode <strong>danificar outras peças</strong>: a inchada pressiona a tela por dentro e pode trincar o display, transformando uma troca de bateria em troca de bateria mais tela. O inchaço também é um <strong>risco de segurança</strong>. Se notar a tela ou a tampa levantando, pare de carregar o aparelho e procure avaliação.</p>
      <p>Outro ponto: antes de concluir que é bateria, vale descartar outras causas — cabo e fonte com defeito, conector de carga sujo ou danificado e aplicativos consumindo em segundo plano. É exatamente isso que o diagnóstico faz.</p>
      <h2>Como funciona a troca na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, a bateria é testada e o sistema de carga do aparelho é verificado antes da troca, para confirmar que a causa é mesmo a bateria. Depois da troca, o aparelho passa por testes de carga, descarga e temperatura. O <strong>diagnóstico é gratuito</strong> e o orçamento, com as condições de garantia, é apresentado antes de você autorizar o serviço. Seus dados ficam preservados.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>A bateria do seu Xiaomi, Redmi ou Poco não dura mais nada ou está inchando? Chame a SUNCELL no WhatsApp, informe o modelo e o que está acontecendo. A gente orienta os primeiros cuidados e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  },
  "celular-esquentando-muito-em-curitiba": {
    slug: "celular-esquentando-muito-em-curitiba",
    title: "Celular Esquentando Muito em Curitiba: Causas em Bateria, Placa, Apps e Carregamento",
    metaDescription: "Celular esquentando muito ao carregar, em jogos, em vídeos ou mesmo parado em Curitiba? Veja as causas em bateria, placa, aplicativos e carregador, os sinais de risco e onde fazer o diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "28 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-celular-esquentando-curitiba.svg",
    summary: "Guia completo sobre celular esquentando muito em Curitiba: aquecimento ao carregar, em jogos e vídeos ou parado; causas em bateria gasta ou inchada, placa, aplicativos, carregador e software, sinais de risco e diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Celular Esquentando", "Superaquecimento Celular", "Bateria Esquentando", "Assistência Técnica Curitiba"],
    faq: [
      { question: "Onde levar o celular que esquenta muito em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "É normal o celular esquentar?", answer: "Esquentar um pouco em jogos pesados, vídeos longos, gravação em alta resolução e durante o carregamento rápido é normal. Não é normal esquentar parado, ao carregar devagar, a ponto de incomodar a mão, desligar sozinho ou mostrar aviso de temperatura com frequência." },
      { question: "Celular esquentando pode ser a bateria?", answer: "Pode. Bateria gasta ou inchada esquenta ao carregar e ao descarregar, e costuma vir junto com descarga rápida e desligamentos. Se a tela ou a tampa estiver levantando, pare de usar e carregar o aparelho e procure avaliação." },
      { question: "O que posso testar antes de levar na assistência?", answer: "Tire a capinha durante a carga, use cabo e fonte confiáveis, feche aplicativos pesados em segundo plano, atualize o sistema e os apps e observe se o calor se concentra em um ponto específico, como perto da câmera ou na parte de baixo. Se o aquecimento continua, é hora do diagnóstico." },
      { question: "Quanto custa consertar o celular que esquenta muito?", answer: "Depende da causa encontrada, por isso o diagnóstico é gratuito: a equipe testa bateria, carregamento, placa e software, apresenta o orçamento e a garantia antes de qualquer serviço, sem compromisso." }
    ],
    contentHtml: `
      <h2>Quando o calor do celular deixa de ser normal</h2>
      <p>Todo celular esquenta um pouco em uso pesado. O sinal de alerta é quando o aparelho <strong>esquenta demais, esquenta parado, esquenta sempre no mesmo ponto</strong> ou começa a <strong>desligar sozinho, travar e descarregar rápido</strong> junto com o calor. Aí o aquecimento é sintoma de algo: <strong>bateria, placa, carregador, aplicativos ou software</strong>.</p>
      <p>Neste guia você entende as causas mais comuns, os testes seguros que pode fazer em casa e quando procurar a <strong>SUNCELL</strong> para o diagnóstico gratuito.</p>
      <h2>Causas mais comuns do superaquecimento</h2>
      <ul>
        <li><strong>Bateria gasta ou inchada:</strong> esquenta ao carregar e ao usar, vem com descarga rápida e pode levantar a tela ou a tampa.</li>
        <li><strong>Carregador e cabo inadequados:</strong> fontes e cabos de procedência duvidosa forçam o circuito de carga e geram calor excessivo.</li>
        <li><strong>Aplicativos em segundo plano:</strong> apps travados, sincronizações infinitas e jogos esquecidos abertos mantêm o processador trabalhando sem parar.</li>
        <li><strong>Curto ou oxidação na placa:</strong> depois de contato com água ou queda, componentes danificados esquentam em um ponto específico do aparelho.</li>
        <li><strong>Conector de carga com problema:</strong> sujeira ou dano no conector gera mau contato, faísca interna e calor na parte de baixo do celular.</li>
        <li><strong>Software desatualizado ou com erro:</strong> sistema e apps antigos podem entrar em loop de processamento e aquecer mesmo com a tela apagada.</li>
      </ul>
      <h2>Testes seguros que você pode fazer</h2>
      <p>Carregue o aparelho <strong>sem a capinha</strong>, com <strong>cabo e fonte confiáveis</strong>, e observe se o calor diminui. Feche os aplicativos pesados, reinicie o celular e mantenha <strong>sistema e aplicativos atualizados</strong>. Repare <strong>onde</strong> esquenta: calor espalhado em jogos costuma ser uso intenso; calor concentrado em um ponto, perto do conector ou da câmera, merece bancada.</p>
      <p>Evite colocar o celular na geladeira, usar gelo ou continuar jogando e carregando ao mesmo tempo quando ele está muito quente: o choque térmico e a insistência podem condenar a bateria e a placa.</p>
      <h2>Sinais de risco: procure assistência sem esperar</h2>
      <p>Procure avaliação técnica se o celular <strong>mostra aviso de temperatura com frequência, desliga sozinho por calor, esquenta parado ou ao carregar devagar</strong>, se a <strong>tela ou a tampa está levantando</strong> ou se o aquecimento começou depois de <strong>queda ou contato com água</strong>. Na bancada, bateria, circuito de carga, placa e consumo do sistema são medidos para encontrar a causa real, sem trocar peça por tentativa.</p>
      <h2>Como funciona o diagnóstico na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o aparelho passa por testes de bateria, carregamento, placa e software para identificar a origem do calor. O <strong>diagnóstico é gratuito</strong>: você descobre a causa e só autoriza o serviço conhecendo o orçamento e a garantia.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>Seu celular está esquentando muito, descarregando rápido ou desligando sozinho? Chame a SUNCELL no WhatsApp, informe a marca e o modelo e conte quando o calor aparece. A gente orienta os primeiros testes e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  }
  ,
  "troca-de-bateria-de-samsung-em-curitiba": {
    slug: "troca-de-bateria-de-samsung-em-curitiba",
    title: "Troca de Bateria de Samsung em Curitiba: Galaxy Descarregando Rápido, Inchando ou Desligando",
    metaDescription: "Bateria de Samsung Galaxy descarregando rápido, desligando sozinha ou inchando em Curitiba? Veja os sinais, os riscos de adiar a troca e onde trocar com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "30 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-troca-de-bateria-samsung-curitiba.svg",
    summary: "Guia completo sobre troca de bateria de Samsung Galaxy em Curitiba: descarga rápida, desligamentos, porcentagem pulando, bateria inchada levantando a tela ou a tampa, riscos e como funciona a troca com diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Troca de Bateria Samsung", "Bateria Galaxy", "Bateria Samsung Inchada", "Assistência Técnica Curitiba"],
    faq: [
      { question: "Onde trocar a bateria do Samsung Galaxy em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Quais os sinais de que a bateria do meu Galaxy precisa trocar?", answer: "Descarga muito rápida, desligar sozinho mesmo com carga, porcentagem pulando, demora para carregar, aquecimento ao carregar e, o mais grave, bateria inchada levantando a tela ou a tampa traseira." },
      { question: "Posso ver a saúde da bateria do Samsung nas configurações?", answer: "Em muitos modelos Galaxy dá para consultar informações da bateria nas configurações e no aplicativo Samsung Members, mas o diagnóstico completo é feito na bancada, testando a bateria e o circuito de carga do aparelho." },
      { question: "A troca de bateria do Samsung apaga meus dados?", answer: "Não. Fotos, conversas e aplicativos ficam na memória interna do aparelho, que não é apagada na troca da bateria. Mesmo assim, fazer backup antes é sempre recomendado quando o aparelho ainda liga." },
      { question: "Quanto custa trocar a bateria de um Samsung Galaxy?", answer: "O valor depende do modelo da linha Galaxy e da bateria indicada para ele, por isso o diagnóstico é gratuito: a equipe confirma o estado da bateria atual, apresenta o orçamento e a garantia antes de qualquer serviço, sem compromisso." }
    ],
    contentHtml: `
      <h2>Bateria de Samsung Galaxy no fim da vida: como reconhecer</h2>
      <p>Com o tempo e os ciclos de carga, a bateria de qualquer <strong>Samsung Galaxy</strong> perde capacidade. Muita gente confunde bateria gasta com defeito de tela, de carregador ou de software — e troca a peça errada. <strong>Descarga rápida, desligamentos inesperados, porcentagem que pula e aquecimento ao carregar</strong> são os sinais clássicos de que a bateria chegou ao limite.</p>
      <p>Neste guia você aprende a identificar cada sinal, entende os riscos de adiar a troca e como funciona o serviço na <strong>SUNCELL</strong>. Para a visão geral de todas as marcas, veja também nosso guia de troca de bateria de celular em Curitiba, e o guia específico de bateria de Xiaomi, Redmi e Poco.</p>
      <h2>Sinais de bateria gasta no Galaxy</h2>
      <ul>
        <li><strong>Descarga rápida:</strong> o celular sai de manhã com 100% e não chega ao fim da tarde, mesmo com o mesmo uso de sempre.</li>
        <li><strong>Desliga sozinho com carga:</strong> apaga com 20% ou 30% no visor e só volta a ligar no carregador.</li>
        <li><strong>Porcentagem pulando:</strong> a carga cai de 60% para 30% em minutos ou sobe de forma estranha ao conectar o cabo.</li>
        <li><strong>Demora para carregar ou não completa:</strong> fica horas no carregador e não chega a 100%, ou esquenta demais no processo.</li>
        <li><strong>Bateria inchada:</strong> a tela ou a tampa traseira começam a levantar e aparece uma fresta na lateral; é o sinal mais urgente de todos.</li>
        <li><strong>Travamentos e lentidão:</strong> com a bateria fraca, o aparelho reduz o desempenho para não desligar, e tudo fica mais lento.</li>
      </ul>
      <h2>Por que não adiar a troca</h2>
      <p>Além do incômodo de viver preso ao carregador, a bateria gasta pode <strong>danificar outras peças</strong>: a inchada pressiona a tela por dentro e pode trincar o display AMOLED do Galaxy, transformando uma troca de bateria em troca de bateria mais tela. O inchaço também é um <strong>risco de segurança</strong>. Se notar a tela ou a tampa levantando, pare de carregar o aparelho e procure avaliação.</p>
      <p>Outro ponto: antes de concluir que é bateria, vale descartar outras causas — cabo e fonte com defeito, conector de carga sujo ou danificado e aplicativos consumindo em segundo plano. É exatamente isso que o diagnóstico faz.</p>
      <h2>Como funciona a troca na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, a bateria é testada e o sistema de carga do aparelho é verificado antes da troca, para confirmar que a causa é mesmo a bateria. Depois da troca, o aparelho passa por testes de carga, descarga e temperatura. O <strong>diagnóstico é gratuito</strong> e o orçamento, com as condições de garantia, é apresentado antes de você autorizar o serviço. Seus dados ficam preservados.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>A bateria do seu Samsung Galaxy não dura mais nada ou está inchando? Chame a SUNCELL no WhatsApp, informe o modelo e o que está acontecendo. A gente orienta os primeiros cuidados e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  },
  "celular-nao-liga-em-curitiba": {
    slug: "celular-nao-liga-em-curitiba",
    title: "Celular Não Liga em Curitiba: Bateria, Botão, Tela, Placa ou Software — Como Descobrir",
    metaDescription: "Celular não liga, não carrega, não dá sinal de vida ou ficou na tela preta em Curitiba? Veja as causas em bateria, botão power, tela, placa e software, os testes seguros e onde fazer o diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "30 de Dezembro de 2026",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-celular-nao-liga-curitiba.svg",
    summary: "Guia completo sobre celular que não liga em Curitiba: aparelho sem nenhum sinal de vida, que não carrega, que vibra mas não acende ou que travou na logo; causas em bateria, botão power, tela, conector, placa e software, testes seguros e diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Celular Não Liga", "Celular Não Carrega", "Celular Morto", "Assistência Técnica Curitiba"],
    faq: [
      { question: "Onde levar o celular que não liga em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Celular que não liga tem conserto?", answer: "Na maioria dos casos, sim. As causas mais comuns são bateria totalmente descarregada ou danificada, conector de carga com problema, tela apagada com o aparelho funcionando por dentro, botão power com defeito e, nos casos mais sérios, placa ou software. O diagnóstico na bancada identifica a causa real." },
      { question: "O que posso testar antes de levar na assistência?", answer: "Deixe o aparelho carregando por pelo menos 30 minutos com cabo e fonte confiáveis, teste outra tomada e outro cabo, e tente ligar segurando o botão power por mais tempo. Se ele vibra ou toca mas a tela continua preta, o problema pode ser a tela, não o aparelho todo." },
      { question: "Vou perder minhas fotos e conversas se o celular não liga?", answer: "Na maioria dos consertos, não: fotos, conversas e aplicativos ficam na memória interna, que não é apagada na troca de bateria, tela, conector ou botão. Casos de placa e software são avaliados individualmente no diagnóstico, e a equipe informa antes qualquer risco aos dados." },
      { question: "Quanto custa consertar um celular que não liga?", answer: "Depende da causa encontrada, por isso o diagnóstico é gratuito: a equipe testa bateria, carregamento, tela, botão e placa, apresenta o orçamento e a garantia antes de qualquer serviço, sem compromisso." }
    ],
    contentHtml: `
      <h2>Celular apagou e não liga mais: por onde começar</h2>
      <p>Poucas coisas assustam tanto quanto apertar o botão e o celular <strong>não dar nenhum sinal de vida</strong>: tela preta, sem carregar, sem vibrar, sem acender o LED. A boa notícia é que, na maioria dos casos, o aparelho tem conserto — e a causa costuma ser mais simples do que parece: <strong>bateria, conector de carga, tela, botão power, placa ou software</strong>.</p>
      <p>Neste guia você entende cada causa, os testes seguros que pode fazer em casa e quando procurar a <strong>SUNCELL</strong> para o diagnóstico gratuito. Se o seu caso é a tela preta com o aparelho ligando, vibrando ou tocando, veja também nosso guia de celular com tela preta em Curitiba.</p>
      <h2>Primeiros testes seguros</h2>
      <ul>
        <li><strong>Carregue por 30 minutos:</strong> bateria totalmente zerada pode demorar a mostrar qualquer sinal; use cabo e fonte confiáveis e teste outra tomada.</li>
        <li><strong>Troque cabo e fonte:</strong> carregador com defeito é uma das causas mais comuns de celular que parece morto.</li>
        <li><strong>Segure o power por mais tempo:</strong> pressione o botão liga/desliga por 15 a 30 segundos para forçar a inicialização em caso de travamento de software.</li>
        <li><strong>Observe os sinais:</strong> se vibra, toca ou esquenta ao carregar, o aparelho está vivo por dentro — a suspeita passa a ser a tela ou o conector dela.</li>
      </ul>
      <p>Evite abrir o aparelho em casa, usar carregadores de procedência duvidosa por horas seguidas ou insistir em ligar um celular que caiu na água: a oxidação avança com o tempo e com a corrente elétrica.</p>
      <h2>Causas mais comuns do celular que não liga</h2>
      <ul>
        <li><strong>Bateria zerada ou danificada:</strong> bateria gasta, inchada ou em curto não entrega energia e o aparelho não reage a nada.</li>
        <li><strong>Conector de carga com problema:</strong> sujeira, folga ou dano no conector impedem a carga e o celular apaga de vez quando a bateria acaba.</li>
        <li><strong>Tela apagada:</strong> depois de queda, o display pode parar de mostrar imagem com o aparelho funcionando — liga, vibra e recebe chamadas, mas a tela fica preta.</li>
        <li><strong>Botão power com defeito:</strong> desgaste ou dano interno no botão impede ligar e desligar o aparelho.</li>
        <li><strong>Placa com curto ou oxidação:</strong> depois de contato com água ou queda forte, componentes da placa podem entrar em curto e bloquear a inicialização.</li>
        <li><strong>Software travado:</strong> atualização interrompida ou erro de sistema pode deixar o celular travado na logo ou sem resposta.</li>
      </ul>
      <h2>Como funciona o diagnóstico na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o aparelho é testado com fonte de bancada e multímetro para medir o consumo de energia, e bateria, carregamento, tela, botão e placa são verificados em sequência, até encontrar a causa real — sem trocar peça por tentativa. O <strong>diagnóstico é gratuito</strong>: você descobre o que aconteceu e só autoriza o serviço conhecendo o orçamento e a garantia. Na maioria dos consertos, seus dados ficam preservados.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>Seu celular não liga, não carrega ou ficou na tela preta? Chame a SUNCELL no WhatsApp, informe a marca e o modelo e conte o que aconteceu antes de ele apagar. A gente orienta os primeiros testes e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  }
  ,
  "troca-de-bateria-de-motorola-em-curitiba": {
    slug: "troca-de-bateria-de-motorola-em-curitiba",
    title: "Troca de Bateria de Motorola em Curitiba: Moto G Descarregando Rápido, Inchando ou Desligando",
    metaDescription: "Bateria de Motorola Moto G ou Edge descarregando rápido, desligando sozinha ou inchando em Curitiba? Veja os sinais, os riscos de adiar a troca e onde trocar com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "1 de Janeiro de 2027",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-troca-de-bateria-motorola-curitiba.svg",
    summary: "Guia completo sobre troca de bateria de Motorola em Curitiba: descarga rápida nos Moto G e Edge, desligamentos, porcentagem pulando, bateria inchada levantando a tela ou a tampa, riscos e como funciona a troca com diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Troca de Bateria Motorola", "Bateria Moto G", "Bateria Motorola Inchada", "Assistência Técnica Curitiba"],
    faq: [
      { question: "Onde trocar a bateria do Motorola em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Quais os sinais de que a bateria do meu Moto G precisa trocar?", answer: "Descarga muito rápida, desligar sozinho mesmo com carga, porcentagem pulando, demora para carregar, aquecimento ao carregar e, o mais grave, bateria inchada levantando a tela ou a tampa traseira." },
      { question: "A troca de bateria do Motorola apaga meus dados?", answer: "Não. Fotos, conversas e aplicativos ficam na memória interna do aparelho, que não é apagada na troca da bateria. Mesmo assim, fazer backup antes é sempre recomendado quando o aparelho ainda liga." },
      { question: "Bateria inchada do Motorola é perigosa?", answer: "Sim, é o sinal mais urgente: a bateria inchada pressiona a tela por dentro, pode trincar o display e representa risco de segurança. Pare de carregar o aparelho e procure avaliação o quanto antes." },
      { question: "Quanto custa trocar a bateria de um Motorola?", answer: "O valor depende do modelo, Moto G, Moto E ou Edge, e da bateria indicada para ele, por isso o diagnóstico é gratuito: a equipe confirma o estado da bateria atual, apresenta o orçamento e a garantia antes de qualquer serviço, sem compromisso." }
    ],
    contentHtml: `
      <h2>Bateria de Motorola no fim da vida: como reconhecer</h2>
      <p>Os <strong>Motorola Moto G, Moto E e Edge</strong> são conhecidos pela bateria que dura o dia todo quando novos. Com o tempo e os ciclos de carga, essa autonomia cai — e muita gente confunde bateria gasta com defeito de tela, de carregador ou de software. <strong>Descarga rápida, desligamentos inesperados, porcentagem que pula e aquecimento ao carregar</strong> são os sinais clássicos de que a bateria chegou ao limite.</p>
      <p>Neste guia você aprende a identificar cada sinal, entende os riscos de adiar a troca e como funciona o serviço na <strong>SUNCELL</strong>. Para a visão geral de todas as marcas, veja também nosso guia de troca de bateria de celular em Curitiba, e os guias específicos de bateria de Samsung Galaxy e de Xiaomi, Redmi e Poco.</p>
      <h2>Sinais de bateria gasta no Motorola</h2>
      <ul>
        <li><strong>Descarga rápida:</strong> o celular sai de manhã com 100% e não chega ao fim da tarde, mesmo com o mesmo uso de sempre.</li>
        <li><strong>Desliga sozinho com carga:</strong> apaga com 20% ou 30% no visor e só volta a ligar no carregador.</li>
        <li><strong>Porcentagem pulando:</strong> a carga cai de 60% para 30% em minutos ou sobe de forma estranha ao conectar o cabo.</li>
        <li><strong>Demora para carregar ou não completa:</strong> fica horas no carregador e não chega a 100%, ou esquenta demais no processo.</li>
        <li><strong>Bateria inchada:</strong> a tela ou a tampa traseira começam a levantar e aparece uma fresta na lateral; é o sinal mais urgente de todos.</li>
        <li><strong>Travamentos e lentidão:</strong> com a bateria fraca, o aparelho reduz o desempenho para não desligar, e tudo fica mais lento.</li>
      </ul>
      <h2>Por que não adiar a troca</h2>
      <p>Além do incômodo de viver preso ao carregador, a bateria gasta pode <strong>danificar outras peças</strong>: a inchada pressiona a tela por dentro e pode trincar o display, transformando uma troca de bateria em troca de bateria mais tela. O inchaço também é um <strong>risco de segurança</strong>. Se notar a tela ou a tampa levantando, pare de carregar o aparelho e procure avaliação.</p>
      <p>Outro ponto: antes de concluir que é bateria, vale descartar outras causas — cabo e fonte com defeito, conector de carga sujo ou danificado e aplicativos consumindo em segundo plano. É exatamente isso que o diagnóstico faz.</p>
      <h2>Como funciona a troca na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, a bateria é testada e o sistema de carga do aparelho é verificado antes da troca, para confirmar que a causa é mesmo a bateria. Depois da troca, o aparelho passa por testes de carga, descarga e temperatura. O <strong>diagnóstico é gratuito</strong> e o orçamento, com as condições de garantia, é apresentado antes de você autorizar o serviço. Seus dados ficam preservados.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>A bateria do seu Motorola não dura mais nada ou está inchando? Chame a SUNCELL no WhatsApp, informe o modelo e o que está acontecendo. A gente orienta os primeiros cuidados e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  },
  "celular-caiu-e-quebrou-a-tela-em-curitiba": {
    slug: "celular-caiu-e-quebrou-a-tela-em-curitiba",
    title: "Celular Caiu e Quebrou a Tela em Curitiba: O Que Fazer, Riscos de Continuar Usando e Como é o Conserto",
    metaDescription: "Celular caiu e quebrou a tela em Curitiba? Veja o que fazer na hora, os riscos de continuar usando com o vidro trincado, a diferença entre vidro e display e onde consertar com diagnóstico gratuito na SUNCELL.",
    category: "Assistência Técnica",
    date: "1 de Janeiro de 2027",
    author: "Equipe Especializada SUNCELL",
    readTime: "6 min de leitura",
    image: "https://www.xiaomishopcell.com/images/blog-celular-caiu-quebrou-tela-curitiba.svg",
    summary: "Guia completo sobre celular que caiu e quebrou a tela em Curitiba: primeiros cuidados após a queda, riscos de continuar usando com vidro trincado ou touch falhando, diferença entre trocar só o vidro e trocar o display completo e como funciona o conserto com diagnóstico gratuito nas lojas SUNCELL no Guaíra e no Alto Boqueirão.",
    tags: ["Celular Caiu", "Tela Quebrada", "Troca de Tela", "Assistência Técnica Curitiba"],
    faq: [
      { question: "Onde consertar a tela quebrada do celular em Curitiba?", answer: "Na SUNCELL, dentro do Mercado Goes: unidade Guaíra, na Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, e unidade Alto Boqueirão, na R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961. Atendimento de segunda a sábado, das 9h às 19h, com diagnóstico gratuito." },
      { question: "Quebrou só o vidro ou o display inteiro?", answer: "Se a imagem aparece normal, sem manchas e o touch responde em toda a tela, o dano pode ser só no vidro. Manchas, linhas, tela preta em parte do visor ou touch falhando indicam dano no display. O diagnóstico na bancada confirma qual peça foi atingida." },
      { question: "Posso continuar usando o celular com a tela trincada?", answer: "Não é recomendado: os cacos podem cortar o dedo, a trinca se espalha com o uso, poeira e umidade entram pela rachadura e podem danificar o display e a placa, e o touch tende a piorar. Quanto antes consertar, menor o risco de o dano aumentar." },
      { question: "A troca de tela apaga meus dados?", answer: "Não. Fotos, conversas e aplicativos ficam na memória interna do aparelho, que não é apagada na troca da tela. Se o aparelho ainda liga, fazer backup antes é sempre uma boa precaução." },
      { question: "Quanto custa trocar a tela de um celular que caiu?", answer: "O valor depende da marca, do modelo e de qual peça foi danificada, vidro ou display completo, por isso o diagnóstico é gratuito: a equipe avalia o dano, apresenta o orçamento e a garantia antes de qualquer serviço, sem compromisso." }
    ],
    contentHtml: `
      <h2>Celular caiu e a tela quebrou: calma, tem conserto</h2>
      <p>É o acidente mais comum com celular: escorregou da mão, caiu do bolso ou da mesa e a <strong>tela trincou</strong>. A primeira dúvida é sempre a mesma: quebrou só o vidro ou o display inteiro? E a segunda: posso continuar usando assim? Neste guia você confere os <strong>primeiros cuidados após a queda</strong>, os riscos de adiar o conserto e como funciona a troca na <strong>SUNCELL</strong>.</p>
      <p>Para detalhes por marca, veja também nossos guias de troca de tela de celular em Curitiba, troca de tela de iPhone, troca de tela de Samsung e troca de tela de Xiaomi. Se a tela ficou preta depois da queda, veja o guia de celular com tela preta.</p>
      <h2>Primeiros cuidados logo após a queda</h2>
      <ul>
        <li><strong>Verifique o touch e a imagem:</strong> passe o dedo (com cuidado, longe dos cacos soltos) por toda a tela e veja se responde em todos os cantos e se a imagem está completa, sem manchas ou linhas.</li>
        <li><strong>Faça backup se o aparelho funciona:</strong> fotos e conversas ficam na memória interna, mas com a tela funcionando é o melhor momento para garantir uma cópia.</li>
        <li><strong>Proteja a tela:</strong> uma película ou até fita adesiva transparente sobre a trinca segura os cacos e evita cortes enquanto você não conserta.</li>
        <li><strong>Não pressione a parte trincada:</strong> apertar o vidro quebrado pode espalhar a trinca e danificar o display que estava bom.</li>
      </ul>
      <h2>Vidro ou display: qual peça quebrou?</h2>
      <p>A tela do celular é um conjunto: o <strong>vidro</strong> por fora e o <strong>display</strong> logo abaixo, que mostra a imagem e capta o toque. Quando só o vidro trinca e imagem e touch seguem perfeitos, o dano é menor. Quando aparecem <strong>manchas, linhas coloridas, pontos pretos, tela apagada em parte do visor ou touch falhando</strong>, o display também foi atingido e a troca é do conjunto. Só o diagnóstico na bancada confirma com certeza qual é o seu caso.</p>
      <h2>Riscos de continuar usando com a tela quebrada</h2>
      <ul>
        <li><strong>Cortes nos dedos:</strong> os cacos do vidro trincado machucam no uso diário.</li>
        <li><strong>A trinca se espalha:</strong> novas quedas, pressão no bolso e variação de temperatura fazem a rachadura crescer.</li>
        <li><strong>Entrada de poeira e umidade:</strong> pela rachadura entram sujeira e água, que podem oxidar a placa e transformar um conserto de tela em um problema maior.</li>
        <li><strong>Touch piora com o tempo:</strong> áreas que hoje respondem podem parar, e você pode ficar sem acesso ao aparelho justamente quando mais precisa.</li>
      </ul>
      <h2>Como funciona o conserto na SUNCELL</h2>
      <p>Na <strong>SUNCELL Assistência Técnica</strong>, o aparelho é avaliado para confirmar se o dano é só no vidro ou também no display, e se a queda afetou outras peças, como câmera, bateria ou carcaça. Depois da troca, tela, touch e sensores são testados na sua frente. O <strong>diagnóstico é gratuito</strong> e o orçamento, com as condições de garantia, é apresentado antes de você autorizar o serviço. Seus dados ficam preservados.</p>
      <h2>Duas lojas em Curitiba: no Guaíra e no Alto Boqueirão</h2>
      <p>As duas unidades ficam dentro do <strong>Mercado Goes</strong>, de segunda a sábado, das 9h às 19h. No <strong>Guaíra</strong>, Rua Maria Moscardi Fanini, 261, WhatsApp (41) 99917-6640, prático para quem vem do Centro e de bairros como no Água Verde, no Portão e no Batel. No <strong>Alto Boqueirão</strong>, R. Pastor Antônio Polito, 1805, WhatsApp (41) 99750-1961, ideal para quem está no Boqueirão, no Xaxim, no Pinheirinho, no Sítio Cercado e em toda a região sul.</p>
      <p>Quem mora em São José dos Pinhais, Pinhais, Colombo, Araucária e outras cidades da Região Metropolitana também encontra atendimento nas duas lojas. Confira aqui no site as páginas por bairro e cidade para escolher a unidade mais perto do seu trajeto.</p>
      <p>Seu celular caiu e a tela quebrou? Chame a SUNCELL no WhatsApp, informe a marca e o modelo e conte como ficou a tela. A gente orienta os primeiros cuidados e faz o diagnóstico gratuito do seu aparelho.</p>
    `
  }

};
