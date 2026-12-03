# João Rodrigues — site atualizado

Esta versão remove as seções **Corra contra o João** e **Cada corrida tem o seu ritmo** (calculadora), os respectivos itens de navegação e as chamadas dos componentes removidos.

Foi adicionada uma faixa editorial **O próximo km ainda está por vir**, com link ao Strava, entre a seção de evolução e os cupons. O site continua estático, sem backend.

**Publicação:** substitua os arquivos do repositório GitHub Pages pelo conteúdo desta pasta e faça commit na branch publicada. Mantenha a estrutura de pastas.

**Atualização de estatísticas:** edite `dados-corrida.json` com os números reais. O projeto não obtém dados privados via API do Strava.

**Teste local:** na pasta do projeto, execute `python3 -m http.server 8000` e abra `http://localhost:8000`.

O arquivo `extras.js` conserva os demais recursos (Everest, trajeto GPX opcional e marcador de quilômetros); os recursos removidos não são inicializados porque seus elementos não existem mais.
