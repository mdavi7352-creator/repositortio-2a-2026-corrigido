# F1 Paddock

Aplicativo Expo/React Native em português para acompanhar a temporada de Fórmula 1.

## O que tem no app

- **Corrida:** próxima etapa, horários em Brasília e posições da sessão mais recente quando há dados da OpenF1.
- **Calendário:** programação do GP de Abu Dhabi, detalhes do circuito, resultados e tabela oficial.
- **Vídeos:** atalhos para os vídeos publicados pela F1 e informações de F1 TV.
- **Mais:** links para Live Timing, notícias, classificação, pilotos, equipes, F1 Academy, F2, Fantasy, ingressos e loja oficial.
- **Visual:** fotos de corrida e logotipos das equipes carregados da mídia oficial da F1, além de mapas de circuito ilustrados.

## Executar

```bash
npm install
npm start
```

## Dados e transmissão

O cronômetro desta interface usa a OpenF1, uma API independente. A faixa de dados históricos não precisa de chave; a OpenF1 informa que o acesso ao vivo durante sessões pode exigir assinatura. Os dados recebidos são atualizados a cada 15 segundos enquanto a tela Corrida está aberta. Para tempos oficiais, transmissão, horários por região e disponibilidade de canais, use os links da Fórmula 1. F1 TV pode exigir assinatura e varia conforme o país.

O aplicativo não transmite vídeo nem pertence à Formula 1, à FIA ou às equipes. Vídeos, notícias, calendários e serviços abrem nos sites oficiais ou nos serviços externos indicados.

As fotos e logotipos remotos precisam de conexão com a internet para aparecer.
