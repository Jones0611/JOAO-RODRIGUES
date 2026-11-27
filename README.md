# João Rodrigues - Site oficial de corrida

Site público e gratuito, pronto para GitHub Pages. Mantém o design original, os cupons, os links sociais e a calculadora de ritmo. A seção "Minha evolução" traz as estatísticas compartilhadas por você em 27/11/2026.

## Arquivos que devem ir para a raiz do repositório

- `index.html` - página principal (substitui a anterior).
- `dados-corrida.json` - números e melhores marcas que você controla.
- `dados-corrida.js` - carrega o JSON no navegador.
- `extras.js` - Everest, desafio "Corra contra o João", projeção de maratona, trajeto GPX e marcador de km no topo.
- `strava-embed.html` - OPCIONAL. A seção do feed vazio saiu do site; o arquivo só serve se você quiser colocar o embed oficial do Strava de volta.
- `assets/correndo.jpg` - sua fotografia, hospedada no próprio GitHub Pages.
- `.nojekyll` - permite servir os arquivos estáticos sem processamento do Jekyll.
- `.gitignore` - evita adicionar arquivos comuns de credenciais por engano.

## Novidades desta versão

- **Corra contra o João** (`#desafio`): o visitante escolhe 1 km, 5 km, 10 km ou meia, digita o tempo dele e vê uma corrida animada contra os seus recordes. Os recordes vêm de `dados-corrida.json`: se você melhorar uma marca lá, o desafio muda sozinho. O tempo do visitante não é enviado nem guardado.
- **Projeção de maratona**: fórmula de Riegel aplicada ao seu 10 km e à sua meia. É estimativa, e o texto do site avisa isso.
- **Everest**: no lugar da barra "ano x histórico", sua elevação aparece medida em Everests (8.849 m), calculada a partir do JSON.
- **Marcador de km**: a barra do topo agora mostra um "km" de 0 a 42,2 conforme a página é rolada.
- **Aviso de publicidade** nos cupons. Confira se o texto ("posso receber algum benefício") descreve de fato o seu acordo com as marcas e ajuste se precisar.
- A seção do feed do Strava ainda sem configuração foi removida (o card do Strava na seção "Meu universo" continua).

## Trajeto real da corrida de 33 km (opcional)

1. No Strava, abra a atividade, clique em `...` e use **Exportar GPX**.
2. Renomeie o arquivo para `corrida-33km.gpx` e coloque em `assets/`.
3. Faça commit. O site desenha o trajeto (sem mapa de fundo) dentro do card "Treino em destaque", com animação.

Sem o arquivo, o trajeto simplesmente não aparece. Por privacidade, o site corta automaticamente os primeiros e os últimos 300 m do trajeto (onde costuma ficar a sua casa); o valor está em `GPX_TRIM_M`, no `extras.js`.

## Publicar no GitHub Pages

O site original indica o repositório `jones0611/JOAO-RODRIGUES`. Este pacote não altera o repositório automaticamente.

1. Abra o repositório no GitHub, de preferência fazendo um backup da versão anterior.
2. Coloque **todos** os arquivos e pastas deste pacote na raiz, mantendo os nomes (inclusive `index.html`).
3. Faça o commit. Confirme em **Settings > Pages** que a origem está como `Deploy from a branch`, branch `main` (ou a branch do seu site), pasta `/(root)`.
4. Acesse: https://jones0611.github.io/JOAO-RODRIGUES/

Se preferir utilizar Git local, clone o repositório, copie o conteúdo do ZIP para dentro dele e execute:

```bash
git add index.html dados-corrida.json dados-corrida.js extras.js strava-embed.html assets/correndo.jpg .nojekyll .gitignore
git commit -m "Adiciona painel de corrida e espaço para o feed oficial do Strava"
git push origin main
```

Troque `main` se o seu repositório usar outra branch.

## Atualizar seus números públicos

Edite `dados-corrida.json` no GitHub. Os campos são: `ano_atual`, `historico`, `recordes` e `destaque`. Os números no HTML são apenas um fallback inicial e são substituídos pelo JSON quando o site é aberto via HTTP. O arquivo não é sincronizado automaticamente com a API do Strava.

Exemplo: altere `ano_atual.distancia_km` de `1255.9` para `1280.4`, atualize `referencia` e faça commit. Quando a página carregar o arquivo novo, a distância e a barra comparativa mudam. Não altere o formato JSON nem use vírgula dentro de números: `1280.4` é correto.

Não foi inventada quilometragem por mês nem meta anual. As marcas e os totais foram transcritos das imagens fornecidas.

## Ativar a atualização automática das atividades visíveis aos fãs

O Strava oferece uma incorporação OFICIAL para o feed de atividades recentes ou o resumo semanal. Ela pode ser mostrada no site sem copiar seus dados pela API.

1. No computador, acesse seu perfil Strava logado.
2. Role abaixo das estatísticas e clique em **Share your Activities / Compartilhe suas atividades**.
3. Copie o código da opção **Recent Runs** (corridas recentes) ou **Last Week** (resumo da semana).
4. No GitHub, edite o arquivo `strava-embed.html`.
5. Substitua o bloco `<div class="embed-empty"> ... </div>` pelo código oficial exato do Strava (incluindo os elementos `<script>` ou `<iframe>` caso estejam no código original).
6. Faça commit e abra o site publicado. Depois disso, **o próprio Strava atualiza o feed** quando novas atividades elegíveis são registradas. Podem existir atrasos.

ATENÇÃO: os widgets mostram apenas o que as configurações do perfil e das atividades permitirem. Verifique se as atividades que deseja divulgar estão públicas. A integração de terceiros pode incluir cookies ou outras tecnologias da plataforma.

Se preferir, você pode deixar o espaço ainda não configurado: os visitantes terão um botão funcionando para acessar seu perfil.

## Por que não criamos um bot para atualizar os contadores públicos via API?

A API do Strava passou a restringir a exibição dos dados de um atleta ao próprio usuário que os autorizou. Publicar os dados coletados da API em uma página que qualquer fã vê não atende a essa regra. Por isso, este pacote separa:

- **Estatísticas autorais do atleta:** números que você fornece diretamente no JSON, como uma vitrine pública.
- **Feed incorporado:** widget publicado e atualizado pelo Strava, conforme as próprias permissões.

Fontes oficiais (consultadas em novembro/2026):
- https://www.strava.com/legal/api
- https://www.strava.com/legal/api_policy
- https://support.strava.com/pt-BR/articles/15402053-compartilhando-suas-atividades-e-rotas-com-uma-incorporacao-do-strava

## Segurança

**Não coloque Client Secret, Access Token, Refresh Token ou senhas em arquivos do repositório.** A imagem de configuração de API compartilhada anteriormente mostrava credenciais. Se foram expostas em locais públicos, regenere/revogue essas credenciais pela configuração do Strava.

O site público não precisa de credenciais OAuth nem GitHub Actions. Ele funciona como site estático no GitHub Pages. Não há backend e os visitantes não precisam entrar com usuário ou senha.

## Validação

Para testar localmente, rode na pasta do projeto:

```bash
python3 -m http.server 8000
```

Abra http://localhost:8000 no navegador. Abrir o HTML diretamente pelo disco (`file://`) pode impedir que o JSON seja lido; nesse caso os valores iniciais continuarão visíveis no HTML.
