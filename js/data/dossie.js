(function () {
  "use strict";

  window.DOSSIE_DATA = {
    meta: {
      titulo: "O mistério do lixo eletrônico",
      slogan: "Uma investigação. Quatro missões. Uma decisão para o futuro.",
      publico: "8º ano do Ensino Fundamental – Ciências",
      localContexto: "Pinheiro (MA)"
    },

    regrasComoJogar: [
      "Leia o caso.",
      "Observe as pistas.",
      "Converse com sua equipe.",
      "Resolva o desafio.",
      "Confira sua resposta e avance."
    ],

    missao1: {
      id: 1,
      titulo: "Missão 1 – O descarte misterioso",
      tituloCurto: "O descarte misterioso",
      capa: "assets/images/missao-1-descarte.jpg",
      objetivo:
        "Reconhecer os diferentes tipos de resíduos, compreender sua composição química e elétrica (incluindo diferentes tecnologias de baterias e substâncias potencialmente perigosas) e entender por que exigem destinação específica.",
      contexto:
        "Durante a organização do laboratório de informática de uma escola municipal em Pinheiro (MA), a equipe encontrou uma caixa sem identificação com nove itens misturados e um bilhete dizendo que tudo poderia ir para o lixo comum. Antes de decidir o que fazer, investiguem o que existe dentro desses materiais.",

      etapas: [
        { id: "1.1", titulo: "Classificar os 9 itens" },
        { id: "1.2", titulo: "Composição e baterias" },
        { id: "1.3", titulo: "Contaminação e logística reversa" }
      ],

      etapa1: {
        titulo: "Etapa 1.1 – Classificação da caixa misteriosa",
        conceitoCientifico: {
          titulo: "Conceito em foco: Composição dos REEE e substâncias específicas",
          texto: "Celulares, computadores e periféricos misturam metais (como cobre, ouro e prata, de alto valor econômico), plásticos, vidro, cerâmicas e componentes eletrônicos. Já as lâmpadas fluorescentes podem conter mercúrio no tubo de vidro, e nem todo item oferece o mesmo risco."
        },
        instrucao:
          "Selecione uma carta de resíduo e depois escolha a categoria correta de destinação. Você não precisa arrastar: basta tocar ou clicar (ou usar Tab e Enter no teclado).",
        categorias: [
          {
            id: "eletroeletronicos",
            nome: "Eletroeletrônicos e acessórios",
            descricao: "Equipamentos e periféricos formados por plásticos, vidro, cerâmicas e metais (como cobre, ouro e prata).",
            cor: "turquesa",
            icone: "plug"
          },
          {
            id: "pilhas-baterias",
            nome: "Pilhas e baterias",
            descricao: "Dispositivos eletroquímicos de diferentes químicas (ex.: alcalinas, íons de lítio) com fluxo próprio de coleta.",
            cor: "laranja",
            icone: "battery"
          },
          {
            id: "lampadas",
            nome: "Lâmpadas",
            descricao: "Lâmpadas fluorescentes podem conter mercúrio e vidro frágil, exigindo descarte separado.",
            cor: "roxo",
            icone: "bulb"
          },
          {
            id: "outros-residuos",
            nome: "Outros resíduos",
            descricao: "Materiais sem componentes eletroeletrônicos ou células eletroquímicas (ex.: papel para reciclagem comum).",
            cor: "verde",
            icone: "leaf"
          }
        ],
        itens: [
          {
            id: "celular",
            nome: "Celular",
            imagem: "assets/images/item-celular.jpg",
            categoriaCorreta: "eletroeletronicos",
            dicaCurta: "Contém placa de circuito com cobre/ouro/prata, plásticos, vidro, cerâmicas e bateria de íons de lítio integrada.",
            explicacao: "O celular é um REEE complexo que reúne materiais valiosos recuperáveis e bateria interna de íons de lítio, exigindo logística reversa ou reparo."
          },
          {
            id: "carregador",
            nome: "Carregador",
            imagem: "assets/images/item-carregador.jpg",
            categoriaCorreta: "eletroeletronicos",
            dicaCurta: "Acessório elétrico com fios de cobre, polímeros isolantes e placa conversora.",
            explicacao: "Carregadores e cabos são acessórios eletroeletrônicos com cobre e componentes recicláveis em fluxo específico."
          },
          {
            id: "notebook",
            nome: "Notebook",
            imagem: "assets/images/item-notebook.jpg",
            categoriaCorreta: "eletroeletronicos",
            dicaCurta: "Computador portátil com placa-mãe, tela, metais condutores, plásticos e bateria de íons de lítio.",
            explicacao: "O notebook é um eletroeletrônico de composição variada; antes do descarte, avalia-se manutenção ou reutilização."
          },
          {
            id: "teclado",
            nome: "Teclado",
            imagem: "assets/images/item-teclado.svg",
            categoriaCorreta: "eletroeletronicos",
            dicaCurta: "Periférico de computador com carcaça polimérica, cabos e circuito interno.",
            explicacao: "Teclados fazem parte dos periféricos eletroeletrônicos e seguem o fluxo de reciclagem de REEE."
          },
          {
            id: "fone-de-ouvido",
            nome: "Fone de ouvido",
            imagem: "assets/images/item-fone.svg",
            categoriaCorreta: "eletroeletronicos",
            dicaCurta: "Acessório com condutores de cobre, ímãs, plásticos e pequenos circuitos.",
            explicacao: "Fones de ouvido também integram os acessórios eletroeletrônicos e não pertencem ao lixo comum."
          },
          {
            id: "impressora",
            nome: "Impressora",
            imagem: "assets/images/item-impressora.jpg",
            categoriaCorreta: "eletroeletronicos",
            dicaCurta: "Equipamento com motores elétricos, placas eletrônicas, plásticos e cartuchos.",
            explicacao: "Impressoras são eletroeletrônicos sujeitos à logística reversa específica junto a fabricantes e pontos de coleta."
          },
          {
            id: "pilhas",
            nome: "Pilhas",
            imagem: "assets/images/item-pilhas.svg",
            categoriaCorreta: "pilhas-baterias",
            dicaCurta: "Dispositivos que armazenam energia por reações eletroquímicas (ex.: pilhas alcalinas), diferentes das baterias de lítio.",
            explicacao: "Pilhas alcalinas, recarregáveis e baterias variam em composição química e têm coletores próprios para evitar rompimento e vazamento de eletrólitos ou metais."
          },
          {
            id: "lampada-fluorescente",
            nome: "Lâmpada fluorescente",
            imagem: "assets/images/item-lampada.svg",
            categoriaCorreta: "lampadas",
            dicaCurta: "Tubo de vidro frágil que pode conter mercúrio em seu interior.",
            explicacao: "Lâmpadas fluorescentes possuem fluxo próprio de coleta sem quebra, pois o mercúrio é tóxico se liberado no ambiente."
          },
          {
            id: "caderno-de-papel",
            nome: "Caderno de papel",
            imagem: "assets/images/item-caderno.svg",
            categoriaCorreta: "outros-residuos",
            dicaCurta: "Material escolar de celulose/papel sem circuito eletroeletrônico ou reação eletroquímica.",
            explicacao: "O caderno de papel pertence à coleta seletiva convencional de papel (outros resíduos)."
          }
        ],
        pistas: [
          "Pista 1: Observe a composição de cada item: quais têm circuitos/fios elétricos, quais são dispositivos eletroquímicos de energia e qual pode conter mercúrio no vidro?",
          "Pista 2: Ao todo são 6 itens em 'Eletroeletrônicos e acessórios', 1 item em 'Pilhas e baterias', 1 item em 'Lâmpadas' e 1 item em 'Outros resíduos'."
        ]
      },

      etapa2: {
        titulo: "Etapa 1.2 – Composição química, baterias e destino do aparelho",
        conceitoCientifico: {
          titulo: "Conceito em foco: Eletroquímica e diferentes tecnologias de baterias",
          texto: "Pilhas e baterias armazenam energia por reações eletroquímicas, mas variam conforme sua química: pilhas alcalinas e baterias de íons de lítio não possuem a mesma composição nem os mesmos riscos de manejo."
        },
        situacao:
          "Ao examinar a caixa em Pinheiro (MA), a equipe notou duas tecnologias diferentes: pilhas alcalinas descarregadas e um notebook que ainda liga (com bateria de íons de lítio enfraquecida e duas teclas soltas). Já o celular (placa oxidada), o carregador partido e a impressora queimada não funcionam mais.",
        perguntaPrincipal:
          "Considerando o estado físico e a composição dos itens, qual decisão e compreensão científica são corretas?",
        opcoes: [
          {
            id: "a",
            texto: "Descartar o notebook junto com as pilhas alcalinas, pois toda pilha ou bateria tem exatamente a mesma composição química e não pode ser avaliada para reparo.",
            correta: false,
            feedbackErro: "Pilhas alcalinas e baterias de íons de lítio usam reações eletroquímicas e materiais diferentes; além disso, um notebook que ainda funciona pode ser reparado ou reutilizado."
          },
          {
            id: "b",
            texto: "Avaliar o reparo ou reutilização do notebook (cuja bateria de íons de lítio ainda opera na tomada) e separar as pilhas alcalinas e os aparelhos inservíveis para destinação específica.",
            correta: true,
            feedbackAcerto: "Correto! Além de recuperar um equipamento útil antes do descarte, vocês reconheceram que pilhas alcalinas e baterias de íons de lítio têm composições químicas e cuidados de manejo distintos."
          },
          {
            id: "c",
            texto: "Abrir a bateria do notebook e queimar a carcaça plástica no pátio da escola para separar os fios de cobre.",
            correta: false,
            feedbackErro: "Romper baterias de íons de lítio ou queimar plásticos e placas libera gases e substâncias perigosas, colocando a saúde da equipe e o ambiente em risco."
          }
        ],
        justificativas: [
          {
            id: "j1",
            texto: "Porque eletroeletrônicos reúnem materiais valiosos e componentes que exigem manejo seguro, e pilhas/baterias variam conforme sua química eletroquímica, devendo-se priorizar o uso e o reparo antes da destinação.",
            correta: true
          },
          {
            id: "j2",
            texto: "Porque pilhas alcalinas e baterias de íons de lítio são feitas do mesmo metal líquido usado em lâmpadas.",
            correta: false
          },
          {
            id: "j3",
            texto: "Porque todo aparelho eletrônico libera suas substâncias tóxicas no ar no exato segundo em que é guardado em uma caixa.",
            correta: false
          }
        ],
        pistas: [
          "Pista 1: Pilhas alcalinas e baterias de íons de lítio armazenam energia por reações eletroquímicas diferentes e não têm os mesmos riscos nem a mesma composição.",
          "Pista 2: Antes de enviar à reciclagem/logística reversa, avalie se o notebook funcional pode ser reparado ou reutilizado; já itens rompidos ou inservíveis precisam de destinação específica."
        ]
      },

      etapa3: {
        titulo: "Etapa 1.3 – Por que existem fluxos diferentes de destinação?",
        conceitoCientifico: {
          titulo: "Conceito em foco: Contaminação ambiental e condições de exposição",
          texto: "Um equipamento íntegro não libera substâncias automaticamente; porém, a quebra, o descarte inadequado no lixo comum e a exposição às condições ambientais (umidade, calor e compactação) podem favorecer a liberação de substâncias contaminantes."
        },
        contexto:
          "Comparem a recomendação do bilhete encontrado na caixa com a explicação técnico-científica da Política Nacional de Resíduos Sólidos (Lei nº 12.305/2010 e Decreto nº 10.240/2020).",
        publicacaoFicticia: {
          perfil: "Bilhete encontrado na caixa do laboratório",
          data: "Orientação informal de descarte",
          fonteCitada: "Sem base técnica apresentada",
          afirmacao:
            "\"Pode jogar celular velho, carregador, pilha, lâmpada e impressora tudo no saco do lixo comum! Isso é tudo igual, é só plástico e metal comum.\""
        },
        fonteInstitucional: {
          orgao: "Base Técnico-Científica e Política Nacional de Resíduos Sólidos (Lei nº 12.305/2010 e Decreto nº 10.240/2020)",
          data: "Legislação e fundamentos de Química/Ciências",
          resumo:
            "REEE combinam materiais recuperáveis (cobre, ouro, prata, plásticos, vidro e cerâmicas) e componentes específicos. Lâmpadas fluorescentes podem conter mercúrio, e pilhas/baterias variam em química eletroquímica. Embora um item íntegro não contamine imediatamente, a quebra, o descarte inadequado e a exposição ao ambiente podem favorecer a liberação de substâncias contaminantes. Por isso, a logística reversa exige pontos de coleta próprios."
        },
        perguntas: [
          {
            id: "p1",
            enunciado:
              "Pergunta 1 (Composição e toxicidade): Por que o bilhete erra ao afirmar que 'é tudo igual' e pode ir para o lixo comum?",
            opcoes: [
              {
                id: "p1_a",
                texto: "Porque esses resíduos têm composições bem distintas: eletrônicos misturam plásticos, vidro, cerâmicas e metais (como cobre, ouro e prata), lâmpadas fluorescentes podem conter mercúrio e pilhas/baterias variam conforme sua química.",
                correta: true
              },
              {
                id: "p1_b",
                texto: "Porque todos os componentes eletrônicos têm exatamente a mesma substância química e o mesmo nível de toxicidade.",
                correta: false
              },
              {
                id: "p1_c",
                texto: "Porque apenas o caderno de papel precisa de coleta especial fora do lixo comum.",
                correta: false
              }
            ]
          },
          {
            id: "p2",
            enunciado:
              "Pergunta 2 (Contaminação ambiental): O que determina o risco de contaminação quando resíduos eletrônicos, pilhas ou lâmpadas são descartados de forma inadequada?",
            opcoes: [
              {
                id: "p2_a",
                texto: "Todo aparelho descartado libera automaticamente todas as suas substâncias no mesmo instante, mesmo que esteja intacto e embalado.",
                correta: false
              },
              {
                id: "p2_b",
                texto: "O risco depende da composição do resíduo, de sua integridade física (como quebra ou rompimento) e das condições de exposição ao ambiente (chuva, umidade, calor, compactação no lixo comum).",
                correta: true
              },
              {
                id: "p2_c",
                texto: "Não existe risco ambiental em nenhum caso, porque o caminhão de coleta transforma mercúrio e baterias em material inofensivo.",
                correta: false
              }
            ]
          }
        ],
        pistas: [
          "Pista 1: Nem todo componente eletrônico tem a mesma substância ou oferece o mesmo risco: observe o que há em eletrônicos (cobre, ouro, prata, vidro, cerâmicas), em lâmpadas (mercúrio) e nas diferentes baterias.",
          "Pista 2: A contaminação ambiental não é instantânea nem igual para tudo — ela é favorecida quando há quebra e exposição às condições ambientais no descarte inadequado."
        ]
      },

      conclusaoMissao: {
        titulo: "Missão 1 concluída! Composição e destinação compreendidas",
        resumo:
          "Vocês identificaram os 4 fluxos de destinação, diferenciaram a composição dos eletroeletrônicos (metais como cobre, ouro e prata, plásticos, vidro e cerâmicas), reconheceram que pilhas alcalinas e baterias de íons de lítio têm químicas distintas, identificaram que lâmpadas fluorescentes podem conter mercúrio e compreenderam como a quebra e a exposição ambiental determinam os riscos de contaminação."
      }
    },

    missao2: {
      id: 2,
      titulo: "Missão 2 – Verdade ou desinformação?",
      tituloCurto: "Verdade ou desinformação?",
      capa: "assets/images/missao-2-desinformacao.jpg",
      objetivo:
        "Investigar a qualidade das informações científicas divulgadas em ambientes digitais — avaliando autoria, data e fonte — e comparar afirmações com evidências científicas sobre composição e contaminação ambiental.",
      contexto:
        "Agora que a equipe domina a composição básica dos resíduos, é hora de checar a qualidade de publicações da internet antes de usá-las na campanha escolar de Pinheiro (MA). Analisem autoria, data, fonte citada e confrontem cada afirmação com as evidências científicas.",

      categoriasClassificacao: [
        {
          id: "confiavel",
          label: "Informação confiável",
          descricao: "Possui autoria identificável, data, fonte científica/institucional verificável e coerência com evidências."
        },
        {
          id: "sem-comprovacao",
          label: "Sem comprovação suficiente",
          descricao: "Falta data, fonte verificável ou dados metodológicos que permitam comprovar a afirmação."
        },
        {
          id: "contradiz",
          label: "Contradiz evidências científicas",
          descricao: "Faz afirmação incompatível com conhecimentos científicos consolidados sobre materiais, composição e impactos."
        }
      ],

      casos: [
        {
          id: "pub1",
          tituloCaso: "Publicação 1 de 3 – Decomposição e contaminação de celulares",
          publicacao: {
            autor: "@TechSemFiltro_BR (perfil anônimo de curiosidades)",
            data: "14/03/2025",
            fonte: "\"Estudo secreto de internet\" (sem link, instituição ou autor)",
            afirmacao:
              "\"Celulares quebrados enterrados no lixo comum viram adubo natural em 2 anos e ajudam as plantas a crescer mais fortes.\"",
            evidenciaDisponivel:
              "Evidência científica: celulares contêm metais, plásticos, vidro, cerâmicas e bateria de íons de lítio. Esses materiais não se transformam em nutrientes (adubo). Embora um aparelho íntegro não libere substâncias de imediato, o descarte inadequado, a quebra e a exposição às condições ambientais podem favorecer a liberação de substâncias contaminantes."
          },
          classificacaoCorreta: "contradiz",
          criteriosJustificativa: [
            {
              id: "c1",
              texto: "A fonte citada ('estudo secreto') não é verificável e não identifica instituição científica.",
              correta: true
            },
            {
              id: "c2",
              texto: "A afirmação contradiz a ciência dos materiais: componentes quebrados e expostos ao ambiente podem favorecer contaminação, não virar adubo.",
              correta: true
            },
            {
              id: "c3",
              texto: "A postagem é confiável porque possui uma data recente (14/03/2025).",
              correta: false
            }
          ],
          pistas: [
            "Pista 1: Ter data recente não garante veracidade. Comparem a ideia de 'virar adubo' com a composição real de metais, plásticos, vidro, cerâmicas e bateria de íons de lítio.",
            "Pista 2: Selecione os dois critérios que apontam fonte não verificável e contradição com os riscos de contaminação ambiental quando há quebra e exposição."
          ],
          explicacaoFinal:
            "Esta publicação contradiz evidências científicas. Materiais de celulares quebrados não viram adubo; dependendo de sua composição, da quebra e das condições de exposição ambiental, podem favorecer a liberação de substâncias contaminantes no solo e na água."
        },
        {
          id: "pub2",
          tituloCaso: "Publicação 2 de 3 – Estatística sem base",
          publicacao: {
            autor: "Blog \"Vida Moderna Hoje\" (sem nome de jornalista ou pesquisador)",
            data: "Sem data de publicação",
            fonte: "\"Ouvi dizer em comentários de vídeo\"",
            afirmacao:
              "\"Pesquisas mostram que 99% dos estudantes brasileiros trocam de celular todo mês porque as operadoras desligam aparelhos com 30 dias.\"",
            evidenciaDisponivel:
              "Evidência disponível: Não existe registro de pesquisa demográfica ou técnica com esse percentual; o tempo de uso varia conforme acesso, manutenção e vida útil dos aparelhos."
          },
          classificacaoCorreta: "sem-comprovacao",
          criteriosJustificativa: [
            {
              id: "c1",
              texto: "Não há data, autoria técnica nem identificação de qual pesquisa realizou o suposto levantamento de 99%.",
              correta: true
            },
            {
              id: "c2",
              texto: "Baseia-se em relato informal ('ouvi dizer'), sem dados metodológicos que sustentem os números.",
              correta: true
            },
            {
              id: "c3",
              texto: "Deve ser aceita como verdadeira porque menciona a palavra 'pesquisas'.",
              correta: false
            }
          ],
          pistas: [
            "Pista 1: Desconfie quando um texto diz 'pesquisas mostram' ou usa números extremos como '99%' sem informar quem pesquisou, quando e onde.",
            "Pista 2: Classifique como 'Sem comprovação suficiente' e marque os critérios ligados à falta de data, autoria e metodologia."
          ],
          explicacaoFinal:
            "Esta publicação tem informações sem comprovação suficiente. Citar a palavra 'pesquisas' sem indicar instituto, data ou método é um sinal clássico de conteúdo não verificável."
        },
        {
          id: "pub3",
          tituloCaso: "Publicação 3 de 3 – Dados globais e recuperação de materiais",
          publicacao: {
            autor: "Portal Ciência & Sustentabilidade (equipe editorial identificada com revisão técnica)",
            data: "08/08/2025",
            fonte: "Global E-Waste Monitor (ONU / UNITAR) e Lei nº 12.305/2010",
            afirmacao:
              "\"O relatório global aponta que menos de um quarto dos resíduos eletrônicos gerados no mundo tem reciclagem formal documentada. Ampliar o reparo e usar pontos de logística reversa reduz riscos ambientais e recupera metais de valor econômico, como cobre, ouro e prata.\"",
            evidenciaDisponivel:
              "Evidência disponível: O Global E-Waste Monitor 2024 (ONU/UNITAR) registrou cerca de 62 bilhões de kg de lixo eletrônico em 2022, com apenas 22,3% coletados e reciclados formalmente; a legislação brasileira prevê logística reversa para recuperação segura de materiais."
          },
          classificacaoCorreta: "confiavel",
          criteriosJustificativa: [
            {
              id: "c1",
              texto: "Apresenta autoria identificável, data clara e fontes institucionais verificáveis (ONU/UNITAR e legislação federal).",
              correta: true
            },
            {
              id: "c2",
              texto: "A afirmação ('menos de um quarto' = 22,3% e recuperação de cobre, ouro e prata) está alinhada às evidências disponíveis.",
              correta: true
            },
            {
              id: "c3",
              texto: "É falsa porque números menores que 25% nunca podem acontecer no mundo real.",
              correta: false
            }
          ],
          pistas: [
            "Pista 1: Verifique se a afirmação ('menos de um quarto', ou seja, < 25%) bate com o dado de 22,3% apresentado nas evidências.",
            "Pista 2: Autoria clara + data + órgão internacional/lei vigente + coerência com os dados = Informação confiável."
          ],
          explicacaoFinal:
            "Esta é uma informação confiável! Os dados conferem com o Global E-Waste Monitor (22,3% é menor que um quarto = 25%), citam fontes verificáveis e apontam corretamente o valor da logística reversa na recuperação de materiais."
        }
      ]
    },

    missao3: {
      id: 3,
      titulo: "Missão 3 – Decisão sustentável",
      tituloCurto: "Decisão sustentável",
      capa: "assets/images/missao-3-decisao.jpg",
      objetivo:
        "Aplicar os conceitos científicos de ciclo de vida dos produtos, economia circular e toxicidade diferenciada para tomar decisões responsáveis de consumo, reparo e descarte.",
      contexto:
        "Agora a equipe atuará como consultora socioambiental em três situações reais de Pinheiro (MA), aplicando os conceitos científicos estudados para justificar cada decisão.",

      casos: [
        {
          id: "dec1",
          titulo: "Caso 1 de 3 – Ciclo de vida dos produtos e consumo consciente",
          tema: "Ciclo de vida dos produtos e obsolescência perceptiva",
          conceitoCientifico: {
            titulo: "Conceito em foco: Ciclo de vida dos produtos",
            texto: "Todo equipamento passa por extração de matérias-primas, fabricação, transporte, utilização e destinação final. A maior parte dos impactos ambientais não ocorre apenas no momento do descarte, mas ao longo da extração, produção e transporte."
          },
          situacao:
            "Lucas tem um smartphone há 2 anos que atende bem às aulas, pesquisas e mensagens, com bateria saudável. Porém, uma campanha publicitária lançou um modelo novo com câmera parecida e ele pensa em pedir a troca imediata só para ter o aparelho da moda.",
          opcoes: [
            {
              id: "a",
              texto: "Trocar o celular todo ano para acompanhar tendências, deixando o antigo parado em uma gaveta.",
              correta: false,
              consequencia: "A troca impulsionada por moda (obsolescência perceptiva) reinicia todo o ciclo de vida de um novo aparelho: nova extração de minérios, fabricação intensiva em energia e transporte."
            },
            {
              id: "b",
              texto: "Manter o celular atual em uso enquanto funciona bem, cuidando da bateria e atualizações, adiando a compra desnecessária.",
              correta: true,
              consequencia: "Decisão responsável: estende a etapa de utilização do ciclo de vida atual, evitando os impactos de extração de matérias-primas, fabricação e transporte de um aparelho novo."
            },
            {
              id: "c",
              texto: "Quebrar o celular atual de propósito para convencer a família a comprar o lançamento.",
              correta: false,
              consequencia: "Danificar um bem funcional gera desperdício econômico e pode romper a bateria de íons de lítio, criando risco de manejo."
            }
          ],
          justificativas: [
            {
              id: "j1",
              texto: "Considerando o ciclo de vida dos produtos, a maior parte dos impactos ocorre antes do descarte (extração, fabricação e transporte), por isso prolongar o uso reduz impactos ambientais e gastos familiares.",
              correta: true
            },
            {
              id: "j2",
              texto: "Porque todo impacto ambiental de um celular acontece somente no último dia em que ele é jogado fora.",
              correta: false
            },
            {
              id: "j3",
              texto: "Porque aparelhos novos não exigem extração de minérios nem transporte industrial.",
              correta: false
            }
          ],
          pistas: [
            "Pista 1: Lembre-se das 5 etapas do ciclo de vida: extração de matérias-primas, fabricação, transporte, utilização e destinação final.",
            "Pista 2: Se a maior parte dos impactos acontece na extração e na fabricação, manter um aparelho funcional em uso é a escolha de menor impacto."
          ],
          explicacaoCompleta:
            "Impacto ambiental: ao analisar o ciclo de vida completo, evitar uma troca prematura poupa energia, água e matérias-primas (como cobre, ouro, prata e lítio) desde a mineração até o transporte. Impacto social: protege o orçamento familiar contra pressões publicitárias."
        },
        {
          id: "dec2",
          titulo: "Caso 2 de 3 – Economia circular: reparo, reutilização e doação",
          tema: "Economia circular, reparo e reutilização",
          conceitoCientifico: {
            titulo: "Conceito em foco: Economia circular",
            texto: "A economia circular propõe prolongar a utilização de materiais e produtos por meio de manutenção, reparo, reutilização, remanufatura e reciclagem, reduzindo a necessidade de extrair novas matérias-primas."
          },
          situacao:
            "Na casa de Carla, em Pinheiro (MA), há um notebook de 5 anos que demora para ligar e dois carregadores USB originais sobrando em ótimo estado. Um colega da mesma turma não tem computador em casa para fazer os trabalhos escolares.",
          opcoes: [
            {
              id: "a",
              texto: "Deixar o notebook e os carregadores esquecidos no fundo do armário até perderem utilidade.",
              correta: false,
              consequencia: "Manter equipamentos funcionais ociosos interrompe o uso útil e impede a inclusão digital de outro estudante."
            },
            {
              id: "b",
              texto: "Aplicar manutenção/reparo simples (limpeza e sistema leve), apagar dados pessoais com segurança e reutilizar ou doar o notebook e o carregador ao colega.",
              correta: true,
              consequencia: "Decisão alinhada à economia circular: prolonga a vida útil de hardware e acessórios, evita a extração de novas matérias-primas e promove inclusão digital."
            },
            {
              id: "c",
              texto: "Descartar o notebook no lixo comum para comprar um novo sem verificar se há manutenção possível.",
              correta: false,
              consequencia: "Desperdiça materiais recuperáveis e descumpre a ordem de prioridade da economia circular."
            }
          ],
          justificativas: [
            {
              id: "j1",
              texto: "Aplica a economia circular (manutenção, reparo e reutilização para reduzir a extração de novas matérias-primas) e gera impacto social positivo com a inclusão digital segura.",
              correta: true
            },
            {
              id: "j2",
              texto: "Porque a economia circular defende descartar computadores antes de testar qualquer manutenção.",
              correta: false
            },
            {
              id: "j3",
              texto: "Porque doar significa entregar o aparelho mantendo todas as senhas e arquivos pessoais intactos.",
              correta: false
            }
          ],
          pistas: [
            "Pista 1: Na economia circular, manutenção, reparo e reutilização vêm antes da reciclagem — reduzindo a demanda por novas matérias-primas.",
            "Pista 2: Antes de doar um computador, sempre apague dados pessoais e senhas com segurança."
          ],
          explicacaoCompleta:
            "Impacto ambiental: manutenção, reparo e reutilização mantêm o equipamento circulando por mais tempo e reduzem a extração de novas matérias-primas. Impacto social: após apagar dados e senhas com segurança, a doação amplia o acesso aos estudos na comunidade."
        },
        {
          id: "dec3",
          titulo: "Caso 3 de 3 – Substâncias perigosas, toxicidade e baterias no descarte",
          tema: "Toxicidade diferenciada, eletroquímica e logística reversa",
          conceitoCientifico: {
            titulo: "Conceito em foco: Substâncias perigosas e toxicidade diferenciada",
            texto: "Nem todo componente eletrônico contém a mesma substância ou oferece o mesmo risco. Lâmpadas fluorescentes podem conter mercúrio; pilhas alcalinas e baterias de íons de lítio variam conforme sua química e exigem manejo sem quebra ou exposição."
          },
          situacao:
            "Na coordenação da escola em Pinheiro (MA) acumularam-se pilhas alcalinas usadas, uma bateria de íons de lítio estufada de tablet antigo, duas lâmpadas fluorescentes queimadas e uma impressora sem peças de reposição (obsolescência técnica).",
          opcoes: [
            {
              id: "a",
              texto: "Colocar pilhas alcalinas, bateria de lítio, lâmpadas fluorescentes e impressora dentro de um mesmo saco preto comum, quebrando as lâmpadas para caberem.",
              correta: false,
              consequencia: "Quebrar lâmpadas fluorescentes pode liberar vapor de mercúrio; misturar bateria de lítio danificada e pilhas alcalinas ao lixo comum favorece rompimento, risco químico e contaminação ambiental."
            },
            {
              id: "b",
              texto: "Manter cada tipo em acondicionamento seguro e sem quebra (protegendo a bateria de lítio estufada e as lâmpadas fluorescentes em separado das pilhas alcalinas e da impressora) e encaminhar tudo a pontos específicos de logística reversa.",
              correta: true,
              consequencia: "Decisão segura e científica: respeita as diferenças químicas e de toxicidade de cada item, evita quebra e exposição ambiental e permite reciclagem ou tratamento adequado."
            },
            {
              id: "c",
              texto: "Enterrar as pilhas e a bateria no quintal da escola para não ocuparem espaço.",
              correta: false,
              consequencia: "A exposição direta ao solo e à umidade favorece a corrosão dos invólucros e a liberação de substâncias contaminantes."
            }
          ],
          justificativas: [
            {
              id: "j1",
              texto: "Porque lâmpadas fluorescentes (com possível mercúrio), pilhas alcalinas, baterias de íons de lítio e impressoras têm composições e riscos distintos; evitar quebra/exposição e usar logística reversa protege a saúde e o ambiente.",
              correta: true
            },
            {
              id: "j2",
              texto: "Porque todas as pilhas, baterias e lâmpadas têm composição idêntica e podem ser quebradas juntas no lixo comum.",
              correta: false
            },
            {
              id: "j3",
              texto: "Porque enterrar baterias no solo impede qualquer contato com água ou microrganismos.",
              correta: false
            }
          ],
          pistas: [
            "Pista 1: Observe que há itens com riscos diferentes: lâmpadas fluorescentes (vidro frágil e possível mercúrio), bateria de íons de lítio estufada, pilhas alcalinas e impressora.",
            "Pista 2: Quando não há reparo (obsolescência técnica), evite quebrar ou expor os componentes e destine cada fluxo à logística reversa específica."
          ],
          explicacaoCompleta:
            "Impacto ambiental: respeitar a composição química de pilhas alcalinas, baterias de íons de lítio e lâmpadas fluorescentes evita quebra e liberação de contaminantes no solo e na água. Impacto social: protege estudantes, funcionários, garis e catadores contra riscos químicos e cortes."
        }
      ]
    },

    missao4: {
      id: 4,
      titulo: "Missão 4 – O futuro está em nossas mãos",
      tituloCurto: "O futuro está em nossas mãos",
      capa: "assets/images/missao-4-futuro.jpg",
      objetivo:
        "Praticar a comunicação científica e o compartilhamento responsável, verificando uma publicação antes de reescrevê-la e produzir o Cartão Educativo da comunidade escolar.",
      contexto:
        "Antes de lançar a campanha de Pinheiro (MA), a equipe recebeu uma mensagem viral pedindo compartilhamento urgente. Primeiro decidam se ela merece ser compartilhada e como reescrevê-la com responsabilidade; depois, produzam o Cartão Educativo com base nas evidências verificadas.",

      etapa1: {
        titulo: "Etapa 4.1 – Desafio: Essa informação merece ser compartilhada?",
        conceitoCientifico: {
          titulo: "Conceito em foco: Comunicação científica e compartilhamento responsável",
          texto: "Na cidadania digital, não basta saber se uma notícia é suspeita: antes de repassar qualquer mensagem, é preciso checar fonte e contexto, identificar exageros ou distorções e reescrever a orientação com base em evidências verificadas."
        },
        publicacao: {
          perfil: "@AlertaEcoUrgente",
          data: "Compartilhada hoje (sem data da publicação original)",
          fonte: "\"Um amigo técnico mandou no grupo\"",
          afirmacao:
            "\"PERIGO IMEDIATO!! Qualquer celular velho ou pilha guardada em casa explode e libera veneno mortal no ar no mesmo dia! Jogue tudo fora hoje mesmo antes que contamine sua família — compartilhe com toda a escola AGORA!\""
        },
        perguntas: {
          q1: {
            enunciado: "1. A informação possui fonte verificável?",
            opcoes: [
              { id: "q1_a", texto: "Não. Citar 'um amigo técnico no grupo' não identifica estudo, órgão oficial nem autor verificável.", correta: true },
              { id: "q1_b", texto: "Sim, porque mencionar um 'amigo técnico' já comprova a informação cientificamente.", correta: false }
            ]
          },
          q2: {
            enunciado: "2. A mensagem está contextualizada?",
            opcoes: [
              { id: "q2_a", texto: "Sim, traz data original, local, tipo de bateria e condições reais de armazenamento.", correta: false },
              { id: "q2_b", texto: "Não. Falta data original, referência técnica e distinção entre equipamentos íntegros, pilhas alcalinas e baterias de íons de lítio.", correta: true }
            ]
          },
          q3: {
            enunciado: "3. Existe alguma informação exagerada ou distorcida?",
            opcoes: [
              { id: "q3_a", texto: "Sim. Afirmar que todo aparelho guardado explode e libera veneno no mesmo dia é alarmista e distorce o fato de que o risco depende da composição, integridade e exposição.", correta: true },
              { id: "q3_b", texto: "Não, porque qualquer celular desligado ou pilha explode imediatamente no mesmo dia.", correta: false }
            ]
          },
          q4: {
            enunciado: "4. A equipe compartilharia essa publicação?",
            opcoes: [
              { id: "q4_nao", texto: "Não compartilharíamos assim, pois espalha pânico, distorce conceitos científicos e induz ao descarte apressado sem logística reversa.", correta: true },
              { id: "q4_sim", texto: "Sim, compartilharíamos imediatamente para assustar os colegas e fazer todo mundo jogar tudo fora hoje.", correta: false }
            ]
          }
        },
        modeloReescrita:
          "Atenção, comunidade escolar! Celulares antigos, pilhas alcalinas e baterias de íons de lítio têm composições diferentes e não devem ir para o lixo comum. Aparelhos íntegros não liberam contaminantes de imediato, mas evitar quebra e encaminhar cada item aos pontos de logística reversa (Lei nº 12.305/2010) protege a saúde e o ambiente.",
        pistas: [
          "Pista 1: Observe se há órgão/estudo verificável (Q1), se há contexto claro sobre tipos de dispositivos (Q2) e se a promessa de 'explosão no mesmo dia' é um exagero alarmista (Q3).",
          "Pista 2: Na cidadania digital, não compartilhamos mensagens alarmistas sem fonte: explicamos o porquê (Q4) e reescrevemos com linguagem calma, precisa e orientada à logística reversa (Q5)."
        ],
        feedbackSucesso:
          "Excelente decisão de cidadania digital! Vocês identificaram a falta de fonte e contexto, apontaram o exagero alarmista, decidiram não repassar desinformação e reescreveram a mensagem com rigor científico."
      },

      bancoEvidenciasVerificadas: [
        {
          id: "ev1",
          titulo: "Composição e recuperação de materiais (REEE)",
          texto: "Eletrônicos combinam plásticos, vidro, cerâmicas e metais valiosos como cobre, ouro e prata; na logística reversa (Lei nº 12.305/2010), esses materiais podem ser recuperados com segurança."
        },
        {
          id: "ev2",
          titulo: "Eletroquímica e toxicidade diferenciada",
          texto: "Pilhas alcalinas, baterias de íons de lítio e lâmpadas fluorescentes (que podem conter mercúrio) têm composições distintas e exigem manejo sem quebra até pontos específicos de coleta."
        },
        {
          id: "ev3",
          titulo: "Ciclo de vida e Economia circular",
          texto: "A maior parte dos impactos ocorre na extração, fabricação e transporte; reparar, reutilizar e remanufaturar reduz a extração de novas matérias-primas."
        },
        {
          id: "ev4",
          titulo: "Dados globais ONU / UNITAR (Global E-Waste Monitor)",
          texto: "Menos de um quarto (22,3%) do lixo eletrônico gerado no mundo é coletado e reciclado formalmente; checar autoria, data, fonte e evidências combate a desinformação."
        }
      ],

      sugestoesExemplo: {
        tituloCampanha: "Menos Desperdício, Mais Ciência!",
        mensagemPrincipal:
          "Antes de trocar ou descartar seu celular, pilha ou computador, pense no ciclo de vida completo: ele pode ser reparado ou reutilizado na economia circular? Se não funcionar mais, dê o destino certo sem quebrar!",
        orientacaoAmbiental:
          "Separe pilhas alcalinas, baterias de íons de lítio, lâmpadas fluorescentes e cabos sem rompê-los e leve aos pontos de logística reversa da escola ou da cidade.",
        informacaoCientifica:
          "Segundo a Lei nº 12.305/2010 e o Global E-Waste Monitor (ONU/UNITAR), apenas 22,3% do lixo eletrônico mundial é reciclado formalmente; componentes eletrônicos contêm materiais valiosos (cobre, ouro, prata) e substâncias cujo risco de contaminação aumenta com quebra e exposição ambiental."
      },

      roteiroApresentacao: [
        "1. Apresentem o título da campanha e expliquem qual problema da escola ou da cidade ela resolve.",
        "2. Leiam a mensagem principal e expliquem como o ciclo de vida e a economia circular apoiam a orientação ambiental.",
        "3. Mostrem qual informação científica verificada fundamenta o cartão (composição, baterias/toxicidade ou dados da ONU/Lei nº 12.305/2010).",
        "4. Contem uma atitude concreta que cada estudante pode tomar ainda esta semana."
      ],

      pistas: [
        "Pista 1: Preencha os 4 blocos do cartão (Título da campanha, Mensagem principal, Orientação ambiental e Informação científica verificada) usando linguagem precisa e clara para a comunidade escolar.",
        "Pista 2: Clique em qualquer item do 'Banco de Evidências Verificadas' para inserir um dado científico revisado no campo 4."
      ]
    },

    conclusao: {
      titulo: "Investigação Concluída!",
      subtitulo: "Parabéns, equipe investigadora! As quatro missões de O mistério do lixo eletrônico foram resolvidas.",
      conhecimentosTrabalhados: [
        "Composição dos resíduos eletroeletrônicos (metais como cobre, ouro e prata, plásticos, vidro e cerâmicas) e seus fluxos específicos na logística reversa (Lei nº 12.305/2010).",
        "Eletroquímica e toxicidade diferenciada: diferenças entre pilhas alcalinas e baterias de íons de lítio, e cuidados com lâmpadas fluorescentes que podem conter mercúrio.",
        "Contaminação ambiental condicionada à composição, integridade física (quebra) e exposição às condições ambientais.",
        "Checagem crítica de informações digitais observando autoria, data, fonte e confronto com evidências científicas.",
        "Ciclo de vida dos produtos e economia circular: manutenção, reparo, reutilização, remanufatura e reciclagem para reduzir a extração de novas matérias-primas.",
        "Comunicação educativa responsável na escola com base em dados verificados."
      ],
      mensagemFinal:
        "A tecnologia transforma nossa aprendizagem, mas cada escolha deixa marcas ao longo de todo o ciclo de vida dos equipamentos. Em Pinheiro (MA) e em qualquer lugar do mundo, investigar evidências antes de compartilhar, prolongar a vida útil dos aparelhos na economia circular e encaminhar corretamente cada tipo de resíduo são atitudes de cidadania científica que protegem pessoas e ecossistemas."
    }
  };
})();
