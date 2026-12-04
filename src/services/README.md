# Serviço de dados da F1

`f1.js` consulta `sessions`, `position` e `drivers` da API independente [OpenF1](https://openf1.org/). A tela busca a sessão mais recente e consulta novamente a cada 15 segundos enquanto estiver aberta.

O OpenF1 oferece acesso histórico sem autenticação e informa que o acesso a dados ao vivo pode exigir uma assinatura. A interface diferencia uma sessão em andamento de uma posição histórica e sempre mantém o link para o Live Timing oficial da F1.

O app não fornece vídeo. Os links de transmissão abrem F1 TV ou a página oficial de opções para assistir. Disponibilidade, canais e planos variam por região.
