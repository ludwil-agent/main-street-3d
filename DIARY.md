# 📓 Diário — Main Street 3D

Diário do projeto, para a gente não se perder. Tom da casa: humildade.
Projeto pequeno, primeiro passo feito com carinho, sonhando grande sem
vanglória. Quem quiser participar ou testar está convidado. 💚

## 29/12/2026 — Nascimento 🏘️

- Wilson aprovou o nome **Main Street 3D** — *"Walk your Main Street.
  Order from your neighbors."* É a versão americana do CONECTA CITY 3D,
  desenhada depois do estudo do mercado americano
  (`../conecta-city-3d/ESTUDO-MERCADO-AMERICANO-2026-12-29.md`): lá o
  coração é pickup + pedido direto sem comissão de 15–30% + rua
  organizada, com o toque brasileiro do entregador da rua.
- Rua-base escolhida: **Bleecker Street, Greenwich Village, Nova York**
  — rua comercial real, bonita e andável, lojinhas sob brownstones com
  escadas de incêndio. Fachadas estilizadas inspiradas; **todas as lojas
  são demo, marcadas como demo**, sem parceria real afirmada. Placa em
  cada porta: *"✨ This shop could be yours"*.
- Pacote completo construído de uma vez, fácil para o comerciante:
  rua andável com avatarzinho + modo mapa/flutuação; portas com brilho,
  setinha e "Come in"; lojas com 3 corredores, menu brilhando em
  prancheta em cada corredor, prateleiras com cartão de produto
  (foto/ilustração, nome, preço em US$), catálogo com 700+ itens e
  busca; carrinho da rua toda; retirada primeiro com "I'm here";
  checkout demo americano (sales tax demo, gorjeta 15/18/20% + custom,
  Apple Pay/cartão demo sem cobrar); pedido caindo no painel do dono;
  painel fácil (chave demo): alerta vivo, resumo do dia, cliente que
  sumiu, fechar loja com um toque (porta baixada/luz apagada),
  promoção para seguidores com limite anti-spam, editar preços; caixa
  de mensagens cliente↔dono dentro da plataforma; entregador da rua
  com cadastro, mapinha ao vivo simulado, rota, ETA e as três formas
  de ganho; alerta vivo na fachada, oferta do dia, feira de sábado,
  dois painéis de propaganda local demo, loja em destaque; lista
  acessível fora do 3D; QR Code da porta gerado no navegador; PWA
  simples; inglês padrão com PT/EN por bandeira.
- Proteção da casa: PolyForm Noncommercial 1.0.0 + NOTICE.md (nome e
  marca de Wilson de Jesus / Ludwil Unity, © 2026; licença comercial ou
  parceria via issue no GitHub). Código aberto de início, para reputação
  nas vitrines e feedback — venda é possibilidade posterior.
- Testes: suíte embutida `?test=1` com **32 testes**, rodados headless
  via `node tests/headless.mjs` — **32/32 passando** (lojas, corredores,
  menus, carrinho multi-loja, checkout tax/tip/cupom, painel do dono,
  anti-spam, mensagens, entregador, lista acessível, QR, PT/EN).
- Honestidade do 3D: estilizado e alegre, cerca de **70%** do caminho
  para o fotorrealista. Não é videogame nem fotografia. Textura de foto
  real da fachada/corredor é o próximo passo, loja a loja.
- Demonstrativo vs real: tudo roda local no navegador (localStorage).
  Pedido, pagamento, conversa, mapa do entregador e cadastro são
  simulações honestas rotuladas demo. Real de verdade: a rua andável,
  os fluxos completos clicáveis e o código aberto.

## 29/12/2026 — Controle consertado + personagem feminino/masculino 🎮

- Wilson testou no celular, mandou print e pediu: controle que anda
  certinho (frente = frente, lado = lado, esquerda, direita, para trás
  até a porta, sem andar torto) e escolha de personagem feminino e
  masculino. Aprovou mexer, testar e publicar.
- O que estava torto: o joystick não tinha `touch-action:none` (o
  celular roubava o gesto e cancelava o toque), apertar e segurar sem
  mover o dedo não andava, a intensidade não era suave e a virada do
  personagem era instantânea.
- Correção: joystick responde já no apertar e segurar, movimento
  relativo à tela/câmera (WASD/setas iguais), inclinação pequena =
  devagar, inclinação total = rápido, zona morta contra deriva,
  parada rápida ao soltar e virada suave pelo caminho mais curto.
- Personagem: botão 🧍 Character/Personagem no topo, escolha
  👩 Feminino (vestido coral, cabelo comprido com coque e tiara
  dourada) ou 👨 Masculino (camisa verde e boné), salva no aparelho
  (localStorage), PT/EN. Vizinhos da rua também ganharam os dois.
- Testes: **43/43 passando** (32 anteriores + 11 novos de movimento
  relativo à câmera, intensidade analógica, segurar/soltar e escolha
  de personagem salva).

## Próximos passos (com o ok do Wilson)

- [ ] Ouvir comentários nas vitrines e consertar, igual aos jogos.
- [ ] Foto real da fachada/corredor virando textura (dono constrói a
      própria loja arrastando produtos).
- [ ] Cérebro de verdade (pedidos/mensagens entre aparelhos) em camada
      gratuita, quando a rua de prova existir.
- [ ] Um dia, quem sabe: associação de rua de verdade, parceiro local
      nos EUA, mais ruas. Sem pressa e sem vanglória. 🏙️
