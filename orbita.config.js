/* Udicode Studio — configuração editável do site.
   Marca, contatos, redes, listas de conteúdo e fotos da equipe ficam aqui. */
window.ORBITA_CONFIG = {
  brand: {
    name: 'Udicode Studio',
    logo: 'udicode-icone.svg',
    year: 2026,
    place: 'Uberlândia · Triângulo Mineiro'
  },
  contact: {
    whatsapp: '5534999191609',          // somente números, com DDI e DDD
    whatsappLabel: '+55 34 99919-1609',
    whatsappCta: 'Conversar com o Sidney',   // texto do botão de WhatsApp no contato
    email: 'sidborgesjr@gmail.com',
    // Quem responde e quando. Ex.: 'Sidney responde de segunda a sexta, das 9h às 18h.'
    responder: 'Quem responde é o Sidney, das 7h às 18h. Atendemos online ou presencialmente em Uberlândia.'
  },
  // A linha "Redes" só aparece quando houver ao menos um perfil aqui.
  // Ex.: { label: 'Instagram', url: 'https://instagram.com/udicodestudio' }
  social: [],
  team: [
    { id: 'sidney', name: 'Sidney Borges', role: 'Comercial' },
    { id: 'matheus', name: 'Matheus Garcez', role: 'Desenvolvimento' },
    { id: 'gabriel', name: 'Gabriel Pedrosa', role: 'Operação' }
  ],
  // Serviço usado na ficha de exemplo da primeira tela.
  heroExample: 'landing',
  services: [
    { id: 'institucional', kicker: 'Presença', name: 'Site institucional', price: 'R$ 979,99', deadline: '15 a 30 dias',
      description: 'Apresente sua empresa, seus serviços e suas formas de contato com um site profissional.',
      includes: ['Até 5 páginas', 'Layout responsivo', 'Formulário e botão de WhatsApp', 'Site publicado e no ar'] },
    { id: 'landing', kicker: 'Conversão', name: 'Landing page', price: 'R$ 499,00', deadline: '15 a 30 dias',
      description: 'Página única focada em uma oferta, campanha ou captação de contatos.',
      includes: ['Estrutura pensada para conversão', 'Chamadas para ação', 'Integração com WhatsApp', 'Otimizada para celular'] },
    { id: 'completo', kicker: 'Conteúdo', name: 'Site completo', pricePrefix: 'a partir de', price: 'R$ 1.200,00', deadline: '4 a 8 semanas',
      description: 'Mais páginas, conteúdo que você mesmo atualiza e recursos definidos no escopo.',
      includes: ['Várias páginas e seções', 'Painel para editar conteúdo', 'Blog opcional', 'SEO inicial'] },
    { id: 'ecommerce', kicker: 'Vendas', name: 'Marketplace / e-commerce', shortName: 'Loja virtual / e-commerce', pricePrefix: 'a partir de', price: 'R$ 1.799,00', deadline: '6 a 12 semanas',
      description: 'Loja virtual ou plataforma com vários vendedores, catálogo e pagamentos.',
      includes: ['Catálogo de produtos', 'Carrinho e pagamento online', 'Painel administrativo', 'Gestão de pedidos'] },
    { id: 'melhoria', kicker: 'Evolução', name: 'Melhoria de site existente', pricePrefix: 'a partir de', price: 'R$ 249,90', deadline: '1 a 6 semanas',
      description: 'Ajustes de visual, desempenho, conteúdo ou correções em um site que já está no ar.',
      includes: ['Diagnóstico inicial', 'Ajustes de layout e responsividade', 'Melhoria de velocidade', 'Correções técnicas'] },
    { id: 'gmn', kicker: 'Local', name: 'Google Meu Negócio', group: 'Presença no Google',
      description: 'Perfil da sua empresa configurado para aparecer no Google Maps e na Pesquisa.',
      includes: ['Criação ou revisão do perfil', 'Fotos, horários e categorias', 'Orientação para avaliações'] },
    { id: 'site-gmn', kicker: 'Pacote', name: 'Pacote Site + Google Meu Negócio', shortName: 'Site + Google Meu Negócio', group: 'Presença no Google',
      description: 'Site institucional e perfil no Google trabalhando juntos para você ser encontrado na sua região.',
      includes: ['Site institucional', 'Perfil no Google Meu Negócio', 'Mapa e WhatsApp integrados'] },
    { id: 'site-gmn-social', kicker: 'Pacote', name: 'Pacote Site + Google Meu Negócio + Social Media', shortName: 'Site + Google + Social Media', group: 'Presença no Google',
      description: 'Site, presença no Google e conteúdo nas redes sociais com uma só equipe.',
      includes: ['Site institucional', 'Perfil no Google Meu Negócio', 'Plano de Social Media', 'Identidade visual consistente'] }
  ],
  // Frase abaixo da introdução dos serviços.
  servicesNote: 'Todos os sites são feitos com cuidados de acessibilidade, sem custo extra.',
  customProject: {
    id: 'sob-medida', kicker: 'Sob medida', name: 'Projeto sob medida', price: 'Faça seu orçamento', deadline: 'Definido após o briefing',
    description: 'Para ideias que não cabem em um modelo pronto: sistemas, integrações e funcionalidades específicas.',
    includes: ['Briefing e levantamento de requisitos', 'Escopo e cronograma próprios', 'Desenvolvimento personalizado']
  },
  premium: [
    { id: 'social', name: 'Plano de Social Media',
      description: 'Conteúdo planejado para manter suas redes ativas e alinhadas ao seu site.',
      includes: ['Planejamento de conteúdo', 'Criação de posts e artes', 'Calendário mensal', 'Relatório de resultados'] },
    { id: 'bot', name: 'Bot de Atendimento',
      description: 'Assistente para WhatsApp e/ou site que responde dúvidas frequentes, qualifica contatos e encaminha para atendimento humano.',
      includes: ['WhatsApp e/ou site', 'Respostas para dúvidas frequentes', 'Qualificação de contatos', 'Encaminhamento para atendimento humano'] }
  ],
  // Níveis de escopo. `services` liga cada nível aos cartões de serviço; a referência de preço vem deles.
  packages: [
    { level: 'Nível 01', name: 'Essencial', tagline: 'O essencial para começar bem.', services: ['landing', 'institucional'],
      items: ['Páginas essenciais', 'Layout responsivo', 'Formulário de contato', 'Publicação do site'] },
    { level: 'Nível 02', name: 'Ampliado', tagline: 'Mais conteúdo e mais alcance.', services: ['completo'],
      items: ['Mais páginas', 'SEO inicial', 'Blog ou área de conteúdo', 'Painel administrativo conforme escopo'] },
    { level: 'Nível 03', name: 'Personalizado', tagline: 'Recursos sob medida para a sua operação.', services: ['ecommerce'],
      items: ['Recursos personalizados', 'Pagamentos online', 'Automações e integrações', 'Otimização de desempenho'] }
  ],
  // Opcionais: ids de `modules`. Cada um leva ao montador com o módulo já marcado.
  optionals: ['blog', 'pagamento', 'painel', 'login', 'integracoes'],
  // Primeiro passo do montador: escolha única.
  needs: [
    { id: 'landing', name: 'Uma página para divulgar uma oferta', service: 'Landing page' },
    { id: 'institucional', name: 'Um site para apresentar meu negócio', service: 'Site institucional' },
    { id: 'completo', name: 'Um site com várias páginas que eu mesmo atualizo', service: 'Site completo' },
    { id: 'ecommerce', name: 'Vender pela internet', service: 'Loja virtual / e-commerce' },
    { id: 'melhoria', name: 'Melhorar um site que já existe', service: 'Melhoria de site existente' },
    { id: 'gmn', name: 'Aparecer no Google Maps', service: 'Google Meu Negócio' },
    { id: 'nao-sei', name: 'Ainda não sei', service: 'Ainda não sei, quero ajuda para decidir' }
  ],
  modules: [
    { id: 'blog', name: 'Blog', hint: 'Publique novidades e seja encontrado nas buscas' },
    { id: 'pagamento', name: 'Pagamento online', hint: 'Receba por Pix, cartão e boleto no próprio site' },
    { id: 'painel', name: 'Painel administrativo', hint: 'Você mesmo troca textos, fotos e preços' },
    { id: 'login', name: 'Login', hint: 'Clientes ou membros acessam uma área só deles' },
    { id: 'whatsapp', name: 'Integração com WhatsApp', hint: 'O cliente chama você com um toque' },
    { id: 'seo', name: 'SEO', hint: 'Mais chance de aparecer bem no Google' },
    { id: 'gmn', name: 'Google Meu Negócio', hint: 'Seu negócio aparece no Google Maps' },
    { id: 'agendamento', name: 'Agendamento', hint: 'O cliente marca horário sozinho, a qualquer hora' },
    { id: 'integracoes', name: 'Integrações externas', hint: 'O site conversa com seu sistema de gestão (ERP, CRM)' },
    { id: 'social', name: 'Plano de Social Media', hint: 'Suas redes com conteúdo planejado todo mês', premium: true },
    { id: 'bot', name: 'Bot de Atendimento', hint: 'Dúvidas frequentes respondidas na hora', premium: true }
  ],
  steps: [
    { name: 'Briefing', text: 'Conversamos sobre seu negócio, seus objetivos, seu público e suas referências.' },
    { name: 'Proposta', text: 'Você recebe escopo, prazo e investimento por escrito antes de começarmos.' },
    { name: 'Desenvolvimento', text: 'Design e código com prévias para você acompanhar e pedir ajustes dentro do escopo.' },
    { name: 'Entrega', text: 'Colocamos o site no ar e mostramos como usar.' },
    { name: 'Suporte', text: 'Seguimos por perto para dúvidas, correções e novas melhorias.' }
  ],
  faq: [
    // `deadlines`: ids de serviços cujos prazos abrem a resposta. Vêm dos cartões, então nunca divergem.
    { q: 'Quanto tempo leva para meu site ficar pronto?', deadlines: ['landing', 'institucional', 'completo'],
      a: 'O prazo começa depois que o briefing é aprovado e você envia os materiais (textos, fotos e logo).' },
    { q: 'Posso pedir alterações durante o projeto?',
      a: 'Sim, dentro do escopo aprovado no briefing: você acompanha as prévias e pede ajustes no que já foi combinado. Páginas ou recursos novos ficam fora desse escopo e são orçados à parte, depois da entrega.' },
    { q: 'E depois que o site fica pronto?',
      a: 'A gente cuida dele para você com um plano mensal de manutenção, separado do valor do projeto e montado de acordo com o que o seu site precisa. O valor do plano vem junto com a proposta.' },
    { q: 'Como entro em contato?',
      a: 'Pelo WhatsApp, pelo formulário ou por e-mail. Quem responde é o Sidney, das 7h às 18h. Também atendemos presencialmente em Uberlândia.' },
    { q: 'Como funciona o orçamento?',
      a: 'Você conta o que precisa, alinhamos o escopo e enviamos uma proposta com valor e prazo fechados. Os valores desta página são só referência.' }
  ],
  // Mostrar os valores de referência nos cartões (false = "A definir na proposta").
  showPrices: true
};
