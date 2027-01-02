# Diário de bordo — Saint Krebs College (Uninogwarts.html)

O jogo é ampliado em **três computadores**, e o GitHub é o ponto de encontro entre eles.
Este diário conta a cada computador o que os outros fizeram.

## Regras para todos os computadores

1. **Antes de começar:** `git pull` e ler as entradas novas deste diário.
2. **Durante o trabalho:** mexer só no que o pedido envolve.
3. **Antes de enviar:** `git pull` de novo. Se outro computador publicou no meio do caminho, juntar as mudanças primeiro e **nunca sobrescrever** o trabalho dele.
4. **Ao terminar:** acrescentar uma entrada **no topo** da lista abaixo e enviar junto com o jogo, no mesmo commit ou logo depois.

Modelo de entrada:

```
### AAAA-MM-DD — <computador> — versão X.YY
- O que mudou (em poucas linhas).
- O que ficou pendente / cuidado para os outros.
```

Nomes dos computadores: **PC Linux** (este diário começou nele); os outros dois escolhem um nome na primeira entrada que escreverem e passam a usar sempre o mesmo.

Observação sobre o PC Linux: lá o jogo é montado a partir de arquivos-fonte (`uninogwarts-phaser/`, fora do GitHub). Cada vez que um dos outros computadores publica um `Uninogwarts.html` novo, o PC Linux devolve as mudanças aos fontes antes de construir. Por isso, editar o `Uninogwarts.html` direto nos outros computadores não tem problema.

---

## Entradas (a mais nova primeiro)

### 2027-01-01 — Notebook Windows — versão 5.41
- "Percorrer a via", fase 1: virou montanha-russa. Cartazes a 365 pontos um do outro (antes 128), subidas, descidas e vales diferentes em cada trecho, carrinho inclinado com o trilho, devagar na subida e rápido na descida, e as bolhas do submarino atrás e na frente.
- A fase 1 agora tem pista própria: bloco `VM_*` (alturas em `VM_H` e `VM_MORROS`), `viaH`, `viaVel`, `buildBgVM` e `drawMontanha`, usado só quando `trOn()`. O `y` do jogador não muda; só o desenho acompanha o trilho. "Regular a via", Liga e fase 2 continuam na pista antiga (`glicX`, `GLIC_W`).
- Os cartazes da fase 1 são preparados no canto da prancheta (`sprite()`), porque a via ficou mais comprida que ela.
- Fantasmas Zeca e Tibúrcio redesenhados no PixelLab: figuras em `GHHI`, desenho em `ghHiFig` e `ghHiDraw`. Valem no colégio, na Sala Oculta e nos créditos.
- PC Linux: trazer estas mudanças para os fontes (`uninogwarts-phaser/`) antes de construir.

### 2027-01-01 — Claude (nuvem) — sem mudança de versão
- Google Analytics instalado nas 28 páginas do site (ID `G-WFNMK3K3MQ`). Cada página ganhou só uma linha antes de `</head>`: `<script src="analytics.js" defer></script>`.
- Arquivo novo `analytics.js`: guarda o ID e o aviso de cookies (Recusar / Aceitar). Para mudar o texto ou o ID, mexer só nele. O Analytics só carrega depois que o visitante aceita, e só no endereço publicado: teste local não conta visita nem mostra o aviso.
- `index.html`: link COOKIES no rodapé, para o visitante rever a escolha.
- O jogo em si não mudou. O repositório `krebs` também não: ele só redireciona para o jogo, onde a visita já é contada.
- **PC Linux:** trazer a linha do `analytics.js` para os fontes (`uninogwarts-phaser/`) antes de construir, senão o próximo `Uninogwarts.html` deixa de ser contado.
- **Todos:** página nova no site precisa dessa mesma linha. Não mexer em `googlea2511b9cd486d858.html`, que é a verificação do Google.

### 2026-12-31 — Notebook Windows — versão 5.40
- Seu Antônio: o jogo salvo agora guarda onde ele está (campo `zel` em `saveData`, funções `janGuarda` e `janVolta`). Ao carregar, ele continua no mesmo lugar e com o mesmo tempo de limpeza; se estava andando, já aparece no destino. Antes, voltava sempre ao térreo.
- Um novo dia continua começando com ele no corredor da secretaria (`diaMundo` descarta `zel`). Jogos salvos antigos abrem normalmente.
- O sorteio dos lugares não mudou: ele ainda favorece o térreo, que tem 3 dos 7 pontos.
- PC Linux: trazer estas mudanças para os fontes (`uninogwarts-phaser/`) antes de construir.

### 2026-12-31 — Notebook Windows — versão 5.39
- Vinheta do AFN Studio na abertura: carregamento, vinheta (cerca de 3,5 s, com som), COMO JOGAR, título. Entra sozinha e não pode ser pulada. Desenho em `#telaAfn`; movimento e som em `vinheta(seguir)`, chamada quando a barra chega a 100%. Não aparece quando o jogo recarrega sozinho (troca de dia).
- A música de abertura continua começando só em COMO JOGAR, agora depois da vinheta.
- Menu principal: NOVO JOGO, CONTINUAR e OPÇÕES não deixam mais o texto sair das caixas, mesmo em janela baixa, celular e com nome comprido.
- Menu principal e COMO JOGAR cabem inteiros na tela, sem barra de rolagem. O CSS está no bloco "(v5.39)", só para `#telaMenu` e `#telaControles`.
- PC Linux: trazer estas mudanças para os fontes (`uninogwarts-phaser/`) antes de construir.

### 2026-12-30 — Notebook Windows — versão 5.38
- 94 móveis que só tinham uma frase de enfeite (carteiras, mesas, bancos, sofás, poltronas) ficaram sem placa e sem diálogo; tocar neles só faz andar. Lista em `MOVEL_MUDO`, regra em `movelMudo(o)`, usada em `nearest()` e `tObjAt()`. Os textos continuam no código.
- Eles voltam a responder quando têm função: folhas em cima, colega sentado, entrega na 101, passo de missão, desafio para rever, Manual de Hemoterapia, ronda noturna e corrida. Móveis com dica de matéria e peças de atividades não estão na lista.
- Cuidado: atividade nova num desses móveis precisa de marca de missão (`markKind`) ou de uma linha em `movelMudo`; senão ele fica mudo.
- PC Linux: trazer estas mudanças para os fontes (`uninogwarts-phaser/`) antes de construir.

### 2026-12-30 — Notebook Windows — versão 5.37
- Relógio de bolso: o botão VOLTAR O TEMPO DESTA FOLHA ficava escondido embaixo da fala do amigo (ou da lupa), mesmo quando a ajuda tinha sido usada em outra folha. `relRender` agora esconde a fala quando o botão aparece; ela volta quando a folha fica em branco.
- O relógio agora tem tela própria no inventário (`invFl.rel`, `relVolta`): escolher a folha e apertar VOLTAR O TEMPO; a folha já abre em branco. Mostra os usos que restam no dia.
- Com mouse ou toque, CONFIRMAR não descontava o uso do relógio e DEIXAR PARA DEPOIS perdia a resposta antiga: `quiz-ok` e `quiz-back` agora chamam sempre a versão atual de `quizEnter` e `closeQuiz`.
- O papagaio Doutor ganhou retrato ao lado das falas (`DOUTOR`, desenhado no próprio código), com o bico abrindo enquanto fala.
- PC Linux: levar estas mudanças aos fontes (`uninogwarts-phaser/`) antes de construir.

### 2026-12-30 — Notebook Windows — versão 5.36
- Virar o aparelho no meio do jogo: ao passar de em pé para deitado, a altura do cenário em pé ficava presa e cortava a sala. O `fit()` agora desfaz tudo o que é do modo em pé; a letra da caixa de fala e o tamanho dos cartazes são recalculados na virada.
- Quadros da ronda noturna (`RET_M`, `#galeria`): agora têm modo em pé. O retrato fica em cima, o balão abaixo, a pergunta num cartão e os botões no rodapé. `cabe` escolhe o tamanho da letra e do retrato para caber em qualquer aparelho; `fundo` desenha a parede e o piso do próprio corredor, em pé e deitado (o fundo antigo, em CSS, saiu). Deitado, a posição de tudo continua igual.
- Submarino (fase 2 do simulador) deitado: `AL` ganhou o valor 2, com cena mais larga (`LGW` x `LGH`, 504 x 294) e enzimas mais distantes (`EMP_DS`, 576 em vez de 384). `W`, `EMP_D`, `EMP_W` e `TUN_X` agora mudam em `alSet`, e só nessa fase. O placar e os avisos ficam no tamanho de sempre (`Motor.fixoK`). Em pé, tudo igual.
- PC Linux: levar estas mudanças aos fontes (`uninogwarts-phaser/`) antes de construir.

### 2026-12-29 — Notebook Windows — versão 5.35
- Os 11 cartazes da glicólise foram redesenhados do zero (não usar mais os antigos). Mesmos nomes de arquivo: `uninogwarts-reacao-01..10.jpg` e `uninogwarts-glicolise.jpg`. Os desenhos de origem estão em `cartazes-fonte/`.
- Descrição da reação 9 (`REACTION_IMG`) agora cita o Mg2+.
- Nome corrigido no jogo todo: 1,3-bifosfoglicerato agora é **1,3-bisfosfoglicerato** (`GLIC_MOL`, `GLIC_Q`, `EMP_NOME`, `EMP_UNO`, `CX_N`, `REACTION_IMG`).
- PC Linux: copiar as 11 imagens novas e levar estas mudanças aos fontes (`uninogwarts-phaser/`) antes de construir.

### 2026-12-29 — Notebook Windows — versão 5.34
- A Grande Corrida com a tela em pé: a pergunta em cima, a ajuda do trio no meio e as peças num painel embaixo, onde depois abre a próxima pista (regras `body.pe #corrida`). Em pé, a seta para cima leva ao botão de ajuda (`anda`, em `CR_PAINEL`). Deitado e no computador, nada mudou.
- Tela de título em pé: a dica "Você sabia?" não fica mais atrás da moldura e tem letra maior (`.rc-dica`).
- Retoques em pé: letra maior em "Toque na tela ou aperte uma tecla para continuar" (`.rc-cont`, `.dt-c`); botão "Entendi, estou pronto!" numa linha só (`.tc-pronto`); título da pergunta das moléculas com espaço entre as linhas (`body.pe #emp .mt`).
- A primeira música só começa na tela COMO JOGAR, logo depois da barra de carregamento (`window.cargaFeita`, lida em `dirige`; `window.acordaMusica` no botão, para iPhone e iPad).
- PC Linux: levar estas mudanças aos fontes (`uninogwarts-phaser/`) antes de construir.

### 2026-12-29 — Notebook Windows — versão 5.33
- Nome padronizado em todo o jogo: frutose-1,6-bisfosfato (antes, "bifosfato" em alguns lugares).
- Percorrer a via, fase 2 (submarino), refeita. Enzimas desenhadas como fitas, com o triplo da distância entre elas, cada uma com a sua garra (`GARRA`, `pInteira`) e em profundidades diferentes (`sitX`, `SIT_Y`, `SIT_L`). A caixa da molécula precisa encaixar no sítio ativo para abrir o menu (`empEncaixa`, `abertura`) e solta em qualquer direção.
- Depois da resposta certa, a reação aparece no sítio (`drawEfx`, `EFX_T`) e só então a molécula se transforma (`NUV_K`). O submarino passa livre pelas enzimas, e o túnel fica trancado até as 10 reações (`drawComporta`). Bolhas na frente e atrás do submarino (`drawBolhas`).
- Só esta fase ficou mais longa: `EMP_D`, `EMP_W` e `TUN_X` são dela, e `SCENE_W.simGlic` agora depende do modo. O trilho, Acelerar/Frear e a Liga continuam com `glicX` e `GLIC_W`. O cenário dela é desenhado na hora, sem tela gravada: com 4282 px, passaria do limite de alguns celulares.
- Menu das moléculas: o teclado chega aos botões VOLTAR e CONFIRMAR (seta para baixo; `emp.pe`).
- Texto de ajuda da fase do submarino atualizado, no teclado e no toque (`AJ_TXT.via2`).
- Submarino, tela deitada: a câmera se aproxima perto da enzima que brilha e se afasta na viagem (`empZoom`, `EMP_ZM`). A ampliação é feita na montagem do quadro pelo Phaser (`Motor.zoom`, em `Motor.compor` e `apresentar`): só a cena cresce; placar e avisos ficam na camada marcada `fixo`. `tWorld` já desconta o zoom.
- Submarino, toque e mouse: a caixa encaixada agora sai do sítio ativo ao tocar em outro ponto ou ao ser arrastada; tocar na caixa sem arrastar abre a escolha (`empNoSitio`, `tGo.en`, `tDrag.cx`).
- Duelo do Lorde Cianeto: a última rodada (três acertos seguidos) tem agora as mesmas duas nuvens verdes da primeira sobre a barra (`D.nv` em `ldTick` e `ldDraw`, com `lv!==1`).
- Quem já tinha jogado a fase vê uma vez as duas falas novas do simulador (`flags.empSitio`, no lugar de `flags.empTun`).
- Formatos de tela, tela em pé (mais alta que larga; `peOn`, classe `pe` no `body`). A cena ocupa a tela, a câmera acompanha o jogador (no submarino, `peCam`) e o rodapé com autoria e versão fica sempre visível. Nos simuladores e nos duelos, a cena fica em cima e um painel próprio embaixo, com os botões (no duelo, "AGORA!"). A tela deitada do computador e do tablet continua igual.
- Submarino em pé: a cena tem 640 de altura em vez de 224, só enquanto a fase dura. Por isso `H`, `AL`, `TUN_Y0` e `TUN_Y1` deixaram de ser constantes, e `SIT_Y`, `ENZ_Y` e `SUB_DY` mudam de valor: tudo é trocado em `alSet`, chamada por `alTroca` no começo de `render`. Girar a tela no meio da fase mantém o submarino na mesma enzima.
- Folhas e atividades em pé e no celular deitado: classes `fo` (em pé), `fd` (celular deitado) e `ob` (atividades desenhadas), funções `foOn` e `foDe`. O meio da folha rola, e título e botões ficam parados. Quadro da galactose, prancheta, Byte e Seu Apagador têm arrumação própria em cada formato. Nada de setas marrons para baixo: o Aldair não gosta.
- Ainda no formato antigo: abertura, pausa, bolsa e diário, e a tela das sílabas de A Grande Corrida. Vão ser decididos nas próximas versões.
- PC Linux: trazer estas mudanças para os fontes.

### 2026-12-28 — Notebook Windows — versão 5.32
- Padrão novo em todo o jogo: primeiro escolher, depois CONFIRMAR, também no toque. Vale para a pergunta do Percorrer a via (falas com `conf:true` começam com `dialog.ch=-1`), Acelerar/Frear a via e Liga (`R.esc`, `R.confRc` em `drawRegTray`), Dona Traça, Seu Byte, Dona Prancheta, quadro do Seu Apagador e fichas do bilhete anônimo (`sg.esc`). Ficaram de fora os duelos, o manual e as sílabas da corrida.
- Dona Gulosa: cada lanche cai uma vez só (`st.indo`), e o jogador sempre escolhe o próximo.
- Sala 101: professores à espera da aula mais altos atrás da mesa (`PROF_SY`). Laboratório: vidros da bancada no lugar (`drawLabBench`).
- Percorrer a via, fases 1 e 2: o triplo da distância até a primeira atividade (`VIA_D`, `viaIni`, `viaCam0`, `GLIC_W`, `TUN_X`, `BKW`, `bgLarg`). Acelerar/Frear e Liga mantêm a distância antiga.
- Acelerar/Frear a via e Liga: saíram as duas setas laranjas (`R.arRc`). Nas fases de acelerar, o carrinho tem uma turbina com fogo (`drawTurbina`).
- A Grande Corrida: música já na largada (60%) e volume normal na corrida (era 45%); pódio a 33% (era 15%), tudo em `crMusica`. Tambores de 3 segundos (`crTambor`). A fumaça do Lorde Cianeto tem o mesmo verde do duelo (`ldFumCor`) e luz própria depois que ele some.
- Folhas e provas: Mystic Alchemy no lugar de Clinical Reasoning (`TRACKS.myst`, `TRACK_DB`, `PLAYLISTS.prova` e a lista dos créditos). O arquivo novo está em `Músicas dos jogos/`.
- Missão da Ana (`MINI.san`): não depende mais de outra missão concluída (`precisa` saiu), é oferecida desde a terça. Falas novas no pedido e no presente. Ela só explica o sorbitol depois da missão (`anaCatarata`, usada em `LUNCH_FALAS` e `LIVRE_FALAS`).
- Missão do Rafael (`MINI.raf`): falas novas no final e no presente. Ele só diz que está sem força no almoço de quarta em diante, até a missão terminar. No dia seguinte à missão, conta que foi ao médico (`rafMedico`, `flags.rafDia`).
- Missão da Júlia (`MINI.jul`): o primo vem na sexta, depois da prova, e não mais "hoje à tarde". Fala nova também no presente (`p101Premio`).
- Missão do Caio (`MINI.cai`): com o quadro pronto, o Seu Apagador diz onde o Caio está no momento (`miniOnde` em `apagadorConversa`), e não sempre "na Sala 101".
- Relógio e roupa da diretora: bastam 3 das 5 missões da turma da 101, em qualquer combinação (`REL_N`, `relTem`, no lugar de `cinco101`). Cena nova: os retratos veem tudo e as penas do papagaio Doutor se acendem (`relFx` fase `penas`). Nomes, presentes e números seguem quem foi ajudado (`REL_P`). `flags.relPres` guarda os presentes que viraram o relógio; os ganhos depois ficam na bolsa (`relUsa`, `slotOn`).
- Cena da Lupa de Cristal (`lupaFala`): quem dá a notícia à diretora é um retrato. O papagaio só aparece na cena do relógio. As falas das duas cenas mudam conforme a que vier primeiro (`flags.lupa`, `flags.relogio`).
- Tadeo não se apresenta mais duas vezes: em `tdConfissao`, quem já o conhece ouve "Ei, [nome]. Vi o selo no seu bolso."
- Capacetes de piloto de caça no acelerar e no frear a via (`CACA_G`, `capaceteCaca`, `cacaOn`): branco e vermelho para o jogador, azul e amarelo para o amigo. O desafio da Liga continua com os capacetes de mergulho.
- Prazo das folhas dito só na segunda e na quinta. Saiu do sino das 7h50 (`classStarts`), do lembrete da Profa. Rosa, de cada entrega (`entregaParcial`), da chegada na sala dos professores, do diário de terça (`AD_HOJE`), do diário da ronda de quarta (`rondaDiario`) e do aviso repetido no fim da aula de quinta (`adFimFalas`).
- Ícone de ajuda "?" (`#btnAjuda`, `#ajTela`, `AJ_TXT`, `ajTema`, `ajAbre`), ao lado da bolsa e do diário, só com uma
  atividade aberta. Texto curto de como jogar, um para teclado e outro para toque ou caneta (`ajToque`). Abre com clique,
  toque ou F1; fecha com ENTENDI, ENTER ou ESC. O jogo inteiro para enquanto ela está aberta. Sem botão no controle.
- Ronda da noite: com a bolsa aberta, o jogo também para (o Prof. Malvar continuava andando).
- PC Linux: trazer estas mudanças para os fontes.

### 2026-12-28 — Notebook Windows — versão 5.31
- Trilha por momento do jogo, com 11 músicas da pasta que ainda não tocavam. Tudo é áudio HTML, no módulo `music`: nada depende do Phaser nem mexe nele.
- Peças novas, logo antes de `const music=`: `musZona` (diz a música do momento), `musEst`, `musConc`, `RESPIRO` e `MUS_REUNIAO`. Dentro do módulo: `dirige(dt)`, chamado por `music.tick`, e os campos `base`, `resp`, `seg` e `conc`. Mudaram também `TRACKS`, `TRACK_DB`, `PLAYLISTS`, `pos`, `FADE` (2,5 s), `preloadNext`, `scene`, `stop`, `special` e `duck`.
- Cada andar tem uma música só. Entre as repetições há 10 s de silêncio, apenas na exploração. Conversa comum não troca de música. Aulas, perguntas e telas de leitura tocam na metade do volume.
- Fora do módulo: `tdLarissaVem` e `tdInvCh` (furto do livro), a emboscada (35% a 40%), `saidaNoite` (a reunião da Liga com Feast of Alchemy a 35%), `posCreditos` (22 s do tema do Tadeo, depois silêncio até o fim), `mqSet` e `crMusica` (a corrida começa com Ignite the Spark).
- Créditos (`creditsBuild`): 10 nomes novos na trilha sonora, 28 no total.
- Não mudaram: os dois duelos com Flash Duel e o silêncio entre eles, jantar, ronda, simulador, duelo dos professores e a música dos créditos.
- Biblioteca: depois de uma recarga ou de Continuar, a Ana já está na sala quando a tela abre. Antes, surgia do nada uns 8 segundos depois (`livreIni(carga)` e um `loadGame` novo junto de `livreTick`).
- PC Linux: trazer estas mudanças para os fontes.

### 2026-12-28 — Notebook Windows — versão 5.30
- Duelo com o Tadeo, primeira parte: o diário volta a brilhar na mão do jogador e não fica mais transparente (em tdDuelDraw, um comentário no meio da linha engolia o código do brilho).
- PC Linux: trazer esta mudança para os fontes.

### 2026-12-28 — Notebook Windows — versão 5.29
- Caçada das pistas do Tadeo: o amigo de aventura raciocina a cada pista e diz o próximo lugar (TD_AMIGO). Nova ordem: Bruno, Dona Tati, Arsenato/tapeçaria, Tadeo e só no fim a Larissa (tdConta). Saíram TD_CONTA, TD_PEDE, TD_LEMBRA, tdDito, tdPend e tdContou; tdVez agora olha o que foi achado. O diário mostra "(pistas: n de 5)". Jogos salvos no meio continuam sem perder pistas.
- Duelo com o Tadeo: segunda parte contra o Lorde Cianeto (ld*), música da vitória bem baixinha e conversa final em 15 caixas. O amigo só volta às cores normais quando o duelo inteiro acaba.
- Cena depois dos créditos nova (posCreditos): o vulto de fumaça roxa vem buscar o Tadeo; as falas esperam o jogador (pcAvanca: ENTER, A ou toque).
- Créditos: a diretora entre os professores, as 18 músicas na trilha sonora, subida mais lenta (16,5 s por tela), Marina e Seu Antônio com desenho.
- Larissa: sem "Agora não", vai andando até a biblioteca, plano mais curto, sem as iscas. Diário: o passo novo vira a última fala da conversa ("Você anota no diário...").
- Velas da Sala 204 com cera verde; as do laboratório antigo continuam claras. Sala da diretora: as magias do relógio e da roupa acompanham as falas. Seu Apagador explica os dois passos. Chapéu da Liga fala ao chegar num lugar ou com o jogador parado.
- Ronda do Malvar sem drible, pegadas fora do tapete, Arsenato contorna os móveis, cera visível, folhas corrigidas no inventário, Larissa fora da sala dos professores.
- PC Linux: trazer estas mudanças para os fontes.

### 2026-12-26 — Notebook Windows — versão 5.28
- A Grande Corrida: nas telas dos desafios, em notebooks pequenos (10 a 12 polegadas) e tablets deitados, a folha usa a largura toda, com sílabas maiores e as falas do trio lado a lado. Só CSS (#corrida, janelas de 960 a 1400 de largura e 441 ou mais de altura); celular e telas maiores não mudam.
- PC Linux: trazer esta mudança para os fontes.

### 2026-12-26 — Notebook Windows — versão 5.27
- A Grande Corrida: a abertura fica sem música; as três músicas tocam inteiras, uma depois da outra (flags.corrida.m), sem trocar a cada acerto; no pódio, a da corrida segue bem baixinho no lugar da do banquete.
- Simulador do laboratório: trocar de atividade ou voltar ao menu não corta mais a música; ela toca até o fim e depois começa a lista do lugar atual (music.scene, music.special com segundo parâmetro).
- PC Linux: trazer estas mudanças para os fontes.

### 2026-12-26 — Notebook Windows — versão 5.26
- A Grande Corrida, 2º andar: o vasinho saiu. Os Desnaturados agora seguem o trio dentro de uma caixa de papelão depois da última pista; flagrados, a caixa foge, bate na parede e os três saem correndo (crCaixa*, NOITE.caixa; v.f e v.cx em flags.corrida). O relógio para durante a cena.
- Sala 204: conversa nova do Prof. Malvar e do Prof. Neto (o caldeirão de 2009).
- PC Linux: trazer estas mudanças para os fontes.

### 2026-12-26 — Notebook Windows — versão 5.25
- A Grande Corrida: o relógio para só em "O que você aprendeu"; na caixa da pista ele corre (desfaz a 5.24).
- PC Linux: trazer estas mudanças para os fontes.

### 2026-12-26 — Notebook Windows — versão 5.24
- A Grande Corrida: o relógio fica parado do acerto até o CONTINUAR (na caixa do aprendizado e na da pista).
- PC Linux: trazer estas mudanças para os fontes.

### 2026-12-26 — Notebook Windows — versão 5.23
- A Grande Corrida: depois de cada acerto, a folha mostra "O que você aprendeu" (CR_APRENDEU, caixa #cr-apr) e, no toque seguinte, a pista. O relógio da corrida para durante essa leitura.
- PC Linux: trazer estas mudanças para os fontes.

### 2026-12-26 — Notebook Windows — versão 5.22
- Fase nova "A Grande Corrida" (noite de terça, 21h, NOITE.n=3): corrida de trios com 8 adivinhações de bioquímica montadas em sílabas, 10 minutos, três trios rivais, recargas próprias, música própria e pódio (vitória ou tempo esgotado). Depois dela vem a quarta-feira normal. Marcas: flags.noiteCorrida (já jogou) e flags.corrida (corrida em andamento, salva no meio pelo noiteCp n=3).
- Código da corrida: bloco único com prefixo cr/CR_ logo antes de "the end of the game's code", estilos .cr- no fim do <style> e pequenos encaixes nas funções das noites (noiteQuer, noiteIni, noiteTitulo, noiteRestaura, noiteFimTxt, noiteRetoma e rcNoite).
- Na corrida, trios e jogador não atravessam móveis nem pessoas (crRota, crMarcha). Pausa e inventário funcionam, menos nas recargas; o relógio para enquanto estão abertos.
- Vulto do "Lorde Cianeto" (figura do PixelLab, CR_MAGO): passa uma vez por andar durante a corrida. O jogo não diz quem é; só o trio do jogador o vê.
- Malvar e Neto esperam o trio na Sala 204. No jantar de segunda, a diretora anuncia a corrida.
- Armário da Sala 101: saiu o desenho do maço. Sala 204 e laboratório antigo: parede de pedra igual à do 2º andar. Sala 204: penumbra, com luz perto das tochas e duas velas a mais. Fim da terça: a bronca do Malvar abre num corte diante da porta da 204.
- Passadeira do 2º andar: saiu o losango gigante diante da biblioteca (runnerBranch sem medalhão).
- PC Linux: trazer estas mudanças para os fontes.

### 2026-12-22 — Notebook Windows — versão 5.21
- Tela de carregamento antes da ronda de quarta (rcNoite, n=4): no lugar da tela simples ("espera"), o desenho a lápis da faculdade à noite com só a janela da sala comum acesa (noiteCena com op.acesa=0), o título "ALOJAMENTO" e "Quarta-feira · 22h00". O "Você sabia?" continua sorteado da lista.
- rcPrevia: a tela do tipo "dia" aceita P.linhas (título e linha de baixo) e P.acesa.
- Observação: ehXbox() responde sempre verdadeiro, então as recargas "do Xbox" valem para todos os aparelhos.
- PC Linux: trazer estas mudanças para os fontes.

### 2026-12-22 — Notebook Windows — versão 5.20
- Prêmios da turma 101 (p101Premio): ao fim de cada minimissão, um presente simples entra no inventário: rótulo de ouro (Júlia), pezinho da irmã (Davi), hemácia de feltro (Rafael), bússola de papel (Caio) e marcador bordado (Ana). Saves antigos ganham o prêmio pela missão já feita (P101_PREMIO no slotOn).
- Relógio de bolso (relCena, relFala, relFxDraw): com os cinco prêmios, a próxima porta leva à sala da diretora, como na cena da lupa (a lupa vem antes, se as duas estiverem pendentes). Os cinco prêmios viram o relógio e saem do inventário.
- Uso do relógio só pelo inventário: o item abre a lista das folhas; numa folha aberta dali, o botão quiz-rel-btn (dois toques) deixa a folha em branco. O uso conta ao confirmar a resposta nova (flags.relUso, 3 por dia); fechar em branco devolve a resposta antiga. Folha entregue continua com os professores, com a resposta nova; a marca da Camila (camVisto) é apagada. Só antes da correção e do fim do prazo.
- Roupa de mago/bruxa sem chapéu (flags.manto, flags.mantoPego): dada na mesma cena, vestida e guardada no armário 42; exclui o jaleco. jalOk(): o laboratório aceita a roupa no lugar do jaleco (sem aviso ao jogador, de propósito).
- PixelLab: estado "Mago" nos 10 avatares (Henrique e Yasmin criados a partir das figuras do jogo), parado e andando; o lado esquerdo é o direito espelhado. Entraram no AVHI com o prefixo M: (20 quadros por avatar, sem expressões; o amigo de aventura usa a mesma roupa).
- PC Linux: trazer estas mudanças para os fontes (inclusive as novas folhas do AVHI).

### 2026-12-22 — Notebook Windows — versão 5.19
- Fim do dia (diaTick e heTick): se a última tarefa termina dentro do corredor das velas ou do laboratório antigo, o dia só acaba quando o jogador sai de lá. Volta a fala dos passos na porta de ferro na terça; ao sair para o 2º andar, o Malvar encerra o dia.
- Aula de quarta no laboratório: AD_LANE.salaLab passou de 236 para 192 (corredor do meio, alinhado com a porta). adSaida agora faz o caminho de ida ao contrário: o Neto não passa mais sobre bancada e geladeira e sai pela porta.
- Kiko no fim da aula de quarta: com a folha 9 pendente, fala sempre do armário do jogador, com o nome dele, qualquer que seja a nota.
- Bruno ao convidar para o desafio da Liga (dzConvite): sempre sem graça por causa da Sala 201 (a cena acontece sempre antes, na terça). Não explica nada.
- PC Linux: trazer estas mudanças para os fontes.

### 2026-12-22 — Notebook Windows — versão 5.18
- Gabriel: a opção "O Duelo Relâmpago" do menu de assuntos só aparece depois que o duelo abre (quarta, caderno do Tiago devolvido).
- Ana na biblioteca mais acima (y 86, almoço e tempo livre): fica atrás das cadeiras, não em cima da mesa.
- Folhas 2 e 7 do banheiro feminino saíram de baixo do tapete: agora em (340,194), à direita dele.
- O amigo entra em qualquer banheiro com o jogador (acabou a espera do lado de fora e a fala "espero aqui fora").
- Inventário: tocar ou clicar num item mostra a descrição dele, como com o controle.
- Ronda (quadro dos suspeitos): o Bruno entra como 5º cartão quando a cena da Sala 201 com ele aconteceu (flags.trTd2B).
- Músicas: uma lista para cada modo do simulador (simVia: Academy Overworld + Arcade Rock Groove; simReg: Galactic Armor + Arcade Rock Groove; simLiga: Blade of Destiny + Academy Overworld) e Starlight Metal Knight nos créditos. Volumes medidos e postos em TRACK_DB.
- Cuidado: este computador edita o `Uninogwarts.html` direto. PC Linux: trazer estas mudanças para os fontes.

### 2026-12-21 — PC Linux — versão 5.17
- Correções: porta da sala dos professores; Ana mais visível na biblioteca; fala do Malvar na 204; papel da ronda no banheiro e dica do amigo no almoxarifado; esconderijo do laboratório antigo mais discreto; diário maior no duelo; "alojamento" no lugar de "sala comunal"; relógio escondido nas cenas finais; telas das missões da 101 cabendo no tablet deitado (falta conferir num tablet real).
- Plaquinhas de interação sobre o objeto (não mais sobre o jogador); a tecla aparece só nas 3 primeiras interações.
- Sala 201: o Tadeo fala com o jogador, e depois com o Bruno.
- O Nome Embaralhado: as pistas vêm uma por vez (selo → Bruno → Arsenato → Dona Tati → deslize do Tadeo), e o jogador conta cada uma à Larissa (2º andar, em frente à biblioteca), que passa a próxima. Minimissão nova do Arsenato: o gato leva o jogador pelo almoxarifado, banheiro do 1º andar, Sala 103 e auditório até a tapeçaria, com pistas desenhadas no chão (espelho rachado, cera verde, fio dourado, fósforo). Item novo no inventário: fio dourado. Conversa das iscas com o Tadeo refeita (ele pergunta, o jogador deixa escapar).
- Desafio secundário aberto no fim das missões do dia e tarefa obrigatória do Dia 1: só uma fala curta do amigo.
- Recuperação: nota abaixo de 7 na entrega → refaz na hora só as folhas erradas ou em branco, com uma pista da Rosa (1–5) ou do Neto (6–10), sem ajuda do amigo nem lupa, relógio parado, nota máxima 7 "(recuperação)". Se não chegar a 7, game over como antes.
- Dia 4: vencer o Tadeo sem ter entregado as folhas → lembrete da Larissa e do amigo, o jogador vai direto para a sala dos professores, a porta fica trancada e a entrega começa sozinha.
- Arquivos novos nos fontes do PC Linux: `110-gato-minimissao.js`, `111-recuperacao.js`, `112-entrega-apos-duelo.js`. Quem editar o `Uninogwarts.html` direto: esses trechos ficam no fim do script.

### 2026-12-21 — PC Linux — versão 5.16 (nenhuma mudança no jogo)
- Pasta local atualizada com o GitHub (estava na 4.99): `Uninogwarts.html`, `index.html`, `projetos.html`, `README.md`, capas `saint-krebs-college-capa*.jpg` e a pasta `arte-godot/`.
- Fontes do PC Linux sincronizados com a 5.16, com a montagem conferida byte a byte com o arquivo publicado.
- Criado este diário. A partir de agora o PC Linux também edita o jogo, seguindo as regras acima.

### 2026-12-17 a 2026-12-20 — outros computadores — versões 5.00 a 5.16
Resumo reconstituído pelo PC Linux a partir dos commits (os detalhes estão no histórico do git):
- 5.00–5.05 (17/12): música do jantar e retomada das faixas após recarga; Fago inteiro na tela; quarta encerra sozinha após o Tadeo; "fuçacinzas"; correção da conversa pós-duelo; Arsenato leva à tapeçaria; iscas da Larissa.
- 5.06 (17/12): plateia em poltronas, banheiros com arte do PixelLab, primeiro save após nome e amigo, recargas por troca de andar, desvio da ronda.
- 5.07–5.08 (18/12): **nome novo, Saint Krebs College** (o arquivo continua `Uninogwarts.html`), capa nova, casas e provetas no Salão Nobre, uniformes, Dona Fá, sala da diretora; capa inteira em qualquer janela.
- 5.09–5.13 (18–19/12): arte nova do PixelLab nos cenários (`arte-godot/`); avatares Vítor e Lívia; retratos de busto na escolha de personagem e de amigo.
- 5.14–5.15 (19/12): corte dos sentados às mesas; tapetes antigos (térreo, 1º e 2º andares, galeria).
- 5.16 (20/12): portas da biblioteca e do auditório vistas de dentro; galeria dos campeões (vitrines, quadro de honra, samambaias); sala 201 na terça: o Tadeo manda o Bruno ao cesto em nome do Prof. Neto.
