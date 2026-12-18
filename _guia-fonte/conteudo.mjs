// =====================================================================
//  CONTEÚDO DO GUIA "10 Dicas Essenciais" — Raio-X Animal
//  Edite os textos aqui e rode:  npm run pdf
// =====================================================================

// Para onde o botão da última página do PDF leva (página do Manual).
export const URL_MANUAL = 'https://cursosinovardigital.github.io/Manual-Raio-X-Animal/manual/';
export const URL_MANUAL_VISIVEL = 'cursosinovardigital.github.io/Manual-Raio-X-Animal/manual';
export const PRECO_MANUAL = '17,90';

export const capa = {
  rotulo: 'Guia gratuito',
  titulo: 'Guia Prático: 10 Dicas Essenciais Para Proteger Seu Pet Todos os Dias',
  subtitulo: 'Cuidados simples para cães e gatos que evitam sustos, emergências e sofrimento silencioso.',
  rodape: ['10 dicas práticas', 'Cães e gatos', 'Leitura de 15 minutos'],
};

export const intro = {
  rotulo: 'Antes de começar',
  titulo: 'Os pequenos sinais que passam batido',
  paragrafos: [
    'A maioria dos problemas sérios com cães e gatos não começa com um grande susto. Começa com algo pequeno: um passeio no horário errado, uma planta nova na sala, um gato que passou a se esconder, um pote de água esquecido. São detalhes que passam batido na correria do dia a dia.',
    'Este guia reúne 10 cuidados práticos, ligados aos temas que mais aparecem no canal Raio-X Animal. Cada dica explica por que aquilo importa, traz três passos para aplicar ainda hoje e mostra o erro que quase todo tutor comete.',
  ],
  aviso: 'Este guia é educativo. Ele não substitui a consulta, o diagnóstico nem o tratamento feitos por um médico-veterinário. Em caso de dor, doença, intoxicação ou qualquer emergência, procure atendimento veterinário imediatamente.',
};

export const dicas = [
  {
    tema: 'Calor e abafamento',
    titulo: 'Calor mata em minutos: proteja seu pet do abafamento',
    porque: 'Cães e gatos quase não suam. Eles perdem calor principalmente pela respiração, e isso tem limite. Em dias quentes ou em ambientes fechados e abafados, a temperatura do corpo pode subir rápido e causar hipertermia (a insolação), uma emergência de verdade. Raças de focinho curto, como pug, buldogue, shih-tzu e gatos persas, além de idosos, filhotes e pets acima do peso, correm mais risco.',
    passos: [
      'Passeie antes das 9h ou depois das 17h. Antes de sair, encoste o dorso da mão no asfalto por 7 segundos: se for desconfortável para você, vai queimar as patas dele.',
      'Garanta sombra, ventilação e água fresca o dia todo, inclusive em lavanderias, quartos fechados e outros cantos onde o pet fica sozinho.',
      'Se ele ofegar sem parar, babar grosso, ficar com a língua muito vermelha ou cambalear, leve-o para um lugar fresco, molhe o corpo com água fresca (não gelada) e siga imediatamente para o veterinário.',
    ],
    erro: 'Deixar o pet “só cinco minutinhos” no carro. Mesmo com o vidro entreaberto e o carro na sombra, a temperatura interna sobe muito em poucos minutos. Se ele não pode descer com você, o lugar dele é em casa.',
  },
  {
    tema: 'Perigos silenciosos',
    titulo: 'Escorpião em casa: o perigo que aparece à noite',
    porque: 'O escorpião-amarelo se espalhou pelas cidades brasileiras e vive escondido em ralos, entulho, frestas e caixas de gordura. Ele sai à noite, justamente quando cães e gatos curiosos exploram a casa. A picada causa dor intensa e, sobretudo em animais pequenos, pode provocar vômitos, tremores e alterações no coração e na respiração.',
    passos: [
      'Coloque telas nos ralos, vede frestas de portas e rodapés e mantenha o quintal sem entulho, tijolos empilhados e folhas acumuladas.',
      'Sacuda caminhas, cobertores e tapetes antes de o pet deitar, principalmente nos meses quentes e chuvosos.',
      'Se suspeitar de picada (choro súbito, lambedura insistente num ponto, salivação, vômito ou tremores), vá ao veterinário na hora. Se for seguro, fotografe o escorpião para ajudar no atendimento.',
    ],
    erro: 'Esperar “para ver se passa”. A piora pode vir em poucas horas, e o tempo até o atendimento faz diferença. Outro erro frequente é espalhar inseticida pelo quintal: o produto pode intoxicar o próprio pet.',
  },
  {
    tema: 'Plantas tóxicas',
    titulo: 'Plantas bonitas que podem envenenar seu pet',
    porque: 'Muitas plantas comuns em casas e apartamentos são tóxicas. Comigo-ninguém-pode, copo-de-leite, antúrio e costela-de-adão irritam a boca e causam salivação, inchaço e vômito. Babosa e espada-de-são-jorge provocam vômito e diarreia. Para gatos, o lírio é o caso mais grave: uma quantidade pequena, até o pólen ou a água do vaso, pode levar à insuficiência renal.',
    passos: [
      'Faça uma lista das plantas da casa e confira cada uma numa fonte confiável, como a lista de plantas tóxicas da ASPCA, ou com o veterinário.',
      'Tire as tóxicas do alcance: prateleiras altas, ambientes fechados ou outra casa. Gato alcança quase tudo, então, com lírios, a regra é não ter.',
      'Ofereça uma opção segura para quem gosta de mastigar folhas, como capim de gato (trigo ou aveia) plantado em vaso.',
    ],
    erro: 'Esquecer dos buquês. Lírios aparecem em arranjos de presente e de datas comemorativas e ficam na mesa, ao alcance do gato. Recusar ou tirar os lírios do buquê é o jeito mais simples de evitar uma emergência.',
  },
  {
    tema: 'Alimentos perigosos',
    titulo: 'Comidas comuns que fazem mal de verdade',
    porque: 'Algumas comidas inofensivas para nós são perigosas para cães e gatos: chocolate (quanto mais amargo, pior), uva e uva-passa, cebola e alho (crus, cozidos ou no tempero), xilitol (adoçante de balas, chicletes e alguns pães e pastas de amendoim), macadâmia, álcool, café e ossos cozidos, que lascam. Os efeitos vão de vômito a lesões nos rins, no fígado ou no sangue.',
    passos: [
      'Use lixeira com tampa e não deixe pratos, bolsas e sacolas de compras ao alcance do pet.',
      'Combine com a família e as visitas: ninguém oferece comida da mesa sem saber o que tem nela. Restos com tempero de cebola e alho são um dos riscos mais esquecidos.',
      'Se ele comer algo suspeito, anote o quê, quanto e a que horas, guarde a embalagem e ligue para o veterinário imediatamente.',
    ],
    erro: 'Tentar fazer o pet vomitar por conta própria com sal, óleo ou água oxigenada. Dependendo do que foi ingerido, isso causa mais dano do que ajuda. Quem decide se e como induzir o vômito é o veterinário.',
  },
  {
    tema: 'Dor escondida',
    titulo: 'Seu pet esconde a dor. Aprenda a enxergar',
    porque: 'Por instinto, cães e gatos disfarçam a dor, porque na natureza mostrar fraqueza é perigoso. Por isso ela raramente aparece como choro. Aparece como mudança: relutância para subir escadas ou pular no sofá, lamber sempre o mesmo ponto, postura encurvada, rosnar ao ser tocado, comer menos. Nos gatos, também se esconder mais, parar de se limpar ou deixar de usar a caixa de areia.',
    passos: [
      'Conheça o normal do seu pet: como ele dorme, come, anda e sobe no sofá. É a comparação com o normal que revela a mudança.',
      'Quando notar algo diferente, anote a data e grave um vídeo curto. No consultório o pet costuma disfarçar ainda mais, e o vídeo ajuda muito.',
      'Se a mudança durar mais de um ou dois dias, ou vier junto com falta de apetite, procure o veterinário.',
    ],
    erro: 'Dar remédio de gente “para aliviar”. Analgésicos e anti-inflamatórios humanos comuns podem ser gravemente tóxicos para pets; o paracetamol, por exemplo, pode matar um gato. Nunca medique sem orientação veterinária.',
  },
  {
    tema: 'Sinais de estresse',
    titulo: 'Os avisos de estresse que vêm antes da mordida',
    porque: 'Antes de rosnar ou morder, cães e gatos dão vários avisos discretos. Nos cães: bocejar fora de hora, lamber o focinho, virar a cabeça, mostrar a parte branca dos olhos e encolher o rabo. Nos gatos: cauda chicoteando, orelhas viradas para trás ou para os lados, pupilas dilatadas e a pele das costas tremendo. Quem reconhece esses sinais evita acidentes e ajuda o pet a se sentir seguro.',
    passos: [
      'Ao perceber os sinais, pare o que está fazendo (carinho, banho, brincadeira) e dê espaço. Deixe sempre uma rota de fuga livre.',
      'Crie um refúgio: um canto calmo, com caminha ou caixa, onde ninguém incomoda. Para gatos, lugares altos também funcionam.',
      'Mantenha uma rotina previsível de comida, passeio e sono. Previsibilidade reduz a ansiedade de cães e gatos.',
    ],
    erro: 'Brigar com o pet quando ele rosna. O rosnado é o aviso. Quem é punido por avisar aprende a pular essa etapa, e a próxima reação pode ser uma mordida “sem aviso”.',
  },
  {
    tema: 'Rotina de passeio',
    titulo: 'Passeio seguro começa antes de abrir o portão',
    porque: 'O passeio é quando o cão gasta energia, explora o mundo e alivia a ansiedade. Também é quando acontecem fugas, brigas, atropelamentos e o contato com carrapatos. Alguns hábitos simples deixam o passeio mais seguro e muito mais proveitoso.',
    passos: [
      'Use peitoral ou coleira bem ajustados: devem passar dois dedos entre a peça e o corpo. Coloque uma plaquinha com o seu telefone e considere o microchip.',
      'Deixe o cão farejar. Cheirar cansa e acalma a mente, e um passeio tranquilo com tempo para farejar costuma render mais do que uma caminhada apressada.',
      'Na volta, confira patas, orelhas e o espaço entre os dedos: procure carrapatos, cortes, espinhos e sinais de queimadura nas almofadinhas.',
    ],
    erro: 'Usar guia retrátil em rua movimentada. Ela dá ao cão metros de liberdade sem controle real, e um puxão em direção à rua acontece mais rápido do que dá tempo de travar. Na cidade, prefira guia fixa de 1,5 a 2 metros.',
  },
  {
    tema: 'Casa segura',
    titulo: 'Janelas, fios e produtos: a casa na altura do pet',
    porque: 'A maioria dos acidentes domésticos acontece com coisas que estão ali há anos. Gatos caem de janelas e sacadas com frequência, inclusive os que “nunca pularam”. Linhas, elásticos e fitas podem ser engolidos e travar o intestino. Produtos de limpeza, remédios e fios ficam ao alcance de quem anda e fareja rente ao chão.',
    passos: [
      'Instale telas de proteção em janelas, sacadas e varandas. Para quem tem gato em apartamento, este é o item de segurança número um.',
      'Guarde produtos de limpeza, remédios, venenos e pilhas em armário fechado ou alto. Não deixe remédio na mesa de cabeceira.',
      'Recolha linhas de costura, elásticos de cabelo, fitas, sacolas e fios soltos. Dê uma volta pela casa agachado, na altura do pet, para enxergar o que ele enxerga.',
    ],
    erro: 'Puxar uma linha ou fio que aparece na boca ou no ânus do pet. Se houver uma parte presa lá dentro, puxar pode cortar o intestino. Não puxe: leve ao veterinário.',
  },
  {
    tema: 'Hidratação',
    titulo: 'Água fresca é saúde, principalmente para gatos',
    porque: 'Gatos descendem de animais do deserto e costumam beber pouca água, o que favorece problemas urinários e renais. Cães também precisam de água sempre disponível, sobretudo no calor e depois dos passeios. E atenção ao contrário: beber muito mais água do que o normal pode ser sinal de doença.',
    passos: [
      'Troque a água todos os dias e lave o pote. Água parada e pote com limo afastam os gatos.',
      'Espalhe mais de um ponto de água pela casa, longe da comida e longe da caixa de areia. Muitos gatos preferem potes largos ou fontes de água corrente.',
      'Para gatos, a alimentação úmida (sachê ou patê) é uma forma prática de aumentar a ingestão de água ao longo do dia.',
    ],
    erro: 'Achar normal quando o pet passa a beber e urinar muito mais do que antes. Isso pode indicar diabetes, doença renal e outros problemas que têm tratamento melhor quando descobertos cedo. Notou a mudança? Leve ao veterinário.',
  },
  {
    tema: 'Plano de emergência',
    titulo: 'Monte seu plano de emergência antes de precisar',
    porque: 'Numa emergência, cada minuto conta, e é justamente quando ninguém consegue pensar com calma. Quem já sabe para onde ir, como levar o pet e o que ter à mão ganha um tempo precioso. Montar esse plano leva menos de meia hora.',
    passos: [
      'Salve no celular o contato e o endereço de uma clínica veterinária 24 horas perto de casa, além do veterinário de confiança.',
      'Acostume o pet à caixa de transporte deixando-a aberta pela casa, com caminha e petiscos dentro. Assim ela deixa de ser “a caixa do veterinário”.',
      'Monte um kit básico: gaze, atadura, soro fisiológico, luvas descartáveis, toalha, lanterna e uma foto da carteira de vacinação. Mantenha a identificação do pet atualizada.',
    ],
    erro: 'Procurar a clínica 24 horas só na hora do susto, às 2 da manhã, com o pet passando mal no colo. É aí que se perde o tempo que poderia fazer diferença.',
  },
];

export const oferta = {
  rotulo: 'Próximo passo',
  titulo: 'Agora vá além das 10 dicas',
  texto: 'Este guia cuida da segurança do dia a dia. O Manual Raio-X Animal vai mais fundo no comportamento: entender o que seu cão ou gato está tentando dizer e resolver os problemas da rotina sem gritos nem castigos.',
  itens: [
    ['A linguagem de cães e gatos', 'rabo, orelhas, bocejos, bigodes e a piscada lenta.'],
    ['Protocolo Anti-Fogos de 14 dias', 'cronograma dia a dia e checklist da noite da virada.'],
    ['Adestramento sem gritos', 'latido no portão, xixi no lugar, passeio sem puxar, Senta, Fica e Vem.'],
    ['Psicologia felina', 'sofá arranhado, caixa de areia, hidratação e gatificação barata.'],
    ['Checklists semanais', 'para usar no celular ou imprimir e colar na geladeira.'],
  ],
  detalhes: 'PDF de 29 páginas • pagamento único • garantia de 7 dias',
  garantia: 'Garantia incondicional de 7 dias: se não gostar, é só pedir o reembolso pela Kiwify dentro do prazo e você recebe 100% do valor de volta.',
  botao: 'Conhecer o Manual completo',
};
