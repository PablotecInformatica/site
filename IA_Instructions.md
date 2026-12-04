# Contexto do projeto — site Pablotec

## Objetivo
Site institucional estático para a Pablotec Soluções em Informática, feito com HTML, CSS3 e JavaScript puro. A hospedagem pretendida é GitHub Pages; não depende de Node.js, servidor de aplicação, framework ou etapa de build.

## Estrutura
- `index.html`: página única, em português (`pt-BR`), com navegação, apresentação, serviços, seção institucional, contatos e rodapé.
- `assets/css/style.css`: identidade visual, layout responsivo, acessibilidade e estilos para dispositivos móveis.
- `assets/js/script.js`: menu móvel acessível e atualização automática do ano no rodapé.
- `assets/img/bunner.png`: imagem de fundo do banner.
- `assets/img/logo.png`: logo exibida no cabeçalho e centralizada sobre o banner.
- `assets/img/icons/`: ícones SVG de redes sociais disponíveis.
- `info.md`: fonte de verdade para os dados comerciais e a lista de serviços. Consultar antes de alterar essas informações.

## Conteúdo da página
- Hero com banner responsivo, logo central, chamada principal e botão para os serviços. Em telas desktop, a altura se adapta à área visível do navegador, descontando o cabeçalho; em telas baixas, o espaçamento e a logo do hero diminuem.
- Oito categorias de serviço: sistemas e servidores; sistemas operacionais e softwares; manutenção em impressoras; manutenção de equipamentos; redes e infraestrutura; consultoria em TI; suporte técnico empresarial; segurança e proteção de dados.
- Endereço: Rua Raimundo Catanhede, 1670 – Setor 1, Jaru – RO, CEP 76890-000.
- Telefones: (69) 99209-7549 e (69) 3521-2299.
- Instagram: https://www.instagram.com/pablotec_informatica/
- Facebook: https://www.facebook.com/PABLOTECSOLUCOES/
- O número principal é usado no link de WhatsApp; o endereço tem link para busca no Google Maps.
- Não há e-mail comercial informado em `info.md`; não inventar um endereço de e-mail.

## Decisões e manutenção
- Manter o site utilizável como arquivos estáticos, com caminhos relativos (compatíveis com GitHub Pages em repositório de projeto).
- Não adicionar ferramentas de build ou dependências npm sem necessidade explícita.
- Em celular, o menu é recolhível; ele informa `aria-expanded`, fecha ao selecionar um link ou pressionar Escape.
- A logo sobrepõe o banner conforme solicitado. A imagem do banner também contém a marca; ajustar escala/posição se a composição visual for alterada. A camada `.hero-shade` escurece o banner para manter o título legível. A seção institucional mostra `logo.png` em vez do monograma anterior.
- A rolagem entre âncoras é suave no CSS e também é acionada explicitamente pelo JavaScript para os links internos; o cabeçalho fixo é considerado. Voltar/avançar no histórico também leva à seção correspondente.
- O site não carrega bibliotecas, fontes ou recursos externos para renderizar; mantém-se estático e independente, além dos links externos acionados pelo visitante.
- Ao atualizar endereço, contatos, links ou serviços, sincronizar a página com `info.md`.
- O ícone `email.svg` disponível é de Mail.ru, não representa um endereço de e-mail da empresa; não usar como contato de e-mail.

## Publicação no GitHub Pages
1. Enviar os arquivos e pastas do projeto para a branch escolhida no repositório GitHub.
2. No repositório, abrir **Settings → Pages**.
3. Em **Build and deployment**, escolher **Deploy from a branch**, selecionar a branch e a pasta raiz (`/`), e salvar.
4. Aguardar o deploy e abrir a URL apresentada pelo GitHub Pages. O ponto de entrada é `index.html`.
5. Se o site estiver em um repositório de projeto, manter todos os links de CSS, JavaScript e imagens relativos como estão.

## Próximos passos possíveis
- Revisar a composição do banner em diferentes larguras e, se necessário, ajustar `background-position` e tamanho da logo em `assets/css/style.css`.
- Testar manualmente os links externos e o layout em celular e desktop antes de publicar.
- Adicionar informações de e-mail ou mapa incorporado somente depois de confirmar os dados e a preferência da empresa.