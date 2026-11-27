<div align="center">

<img src="assets/correndo.jpg" alt="João Rodrigues correndo" width="310" />

# 🏃‍♂️ João Rodrigues — Feito de Movimento

### Não é só sobre correr. É sobre continuar em movimento.

Um espaço para compartilhar minha trajetória na corrida, minha evolução, os treinos, os desafios e um pouco da vida real entre um quilômetro e outro.

[**🌐 Visitar meu site**](https://jones0611.github.io/JOAO-RODRIGUES/) · [**🏅 Meu Strava**](https://www.strava.com/athletes/61749459) · [**📸 Instagram**](https://www.instagram.com/rodrigues.joaov/)

![GitHub Pages](https://img.shields.io/badge/Hospedagem-GitHub%20Pages-222222?logo=github&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Responsivo](https://img.shields.io/badge/Layout-Responsivo-78A22F)

</div>

---

## 💚 Sobre o projeto

Este é meu cantinho na internet para mostrar que **cada treino conta e cada passo tem sua história**.

O site reúne meus melhores momentos na corrida, recordes pessoais, números da minha jornada, links para acompanhar minhas atividades e ferramentas úteis para quem também gosta de correr. Tudo com uma identidade visual própria, pensado para funcionar no celular e no computador.

> **Corre. Respira. Repete.** O importante é seguir no seu ritmo.

## ✨ O que você encontra por aqui

| Seção | O que oferece |
| :--- | :--- |
| 🏃 **Minha evolução** | Estatísticas do ano e números acumulados da minha trajetória. |
| 🏆 **Melhores marcas** | Recordes pessoais em distâncias de 400 m até 30 km. |
| 📍 **Corrida em destaque** | Um registro especial de 33 km, com ritmo, tempo e elevação. |
| 🧡 **Strava** | Acesso ao meu perfil e espaço para incorporar o feed oficial de atividades. |
| 🎁 **Cupons** | Códigos promocionais de parceiros, com botão para copiar. |
| ⏱️ **Calculadora de ritmo** | Cálculo de pace, tempo previsto e parciais para diferentes distâncias. |
| 📲 **Contato e redes sociais** | Links para acompanhar meus conteúdos e entrar em contato. |

## 📊 Minha jornada em números

*Dados compartilhados em 27/11/2026 — sujeitos a atualização manual no site.*

| Indicador | Em 2026 | Histórico total |
| :--- | ---: | ---: |
| 🏃 Atividades | **124** | **324** |
| 📏 Distância | **1.255,9 km** | **2.496,4 km** |
| ⏳ Tempo em atividade | **125h 49min** | **275h 22min** |
| ⛰️ Elevação | **8.503 m** | **20.795 m** |

### 🥇 Alguns recordes pessoais

| Distância | Marca |
| :--- | ---: |
| 1 km | **4:08** |
| 5 km | **22:39** |
| 10 km | **47:16** |
| Meia maratona | **1:43:26** |
| 30 km | **2:55:57** |

Os demais recordes também estão disponíveis no site.

---

## 🚀 Acesse o site

**👉 [jones0611.github.io/JOAO-RODRIGUES](https://jones0611.github.io/JOAO-RODRIGUES/)**

O acesso é público e gratuito. Quem quiser acompanhar minha jornada não precisa criar conta no site.

## 🧰 Tecnologias

O projeto foi desenvolvido como um **site estático**, sem necessidade de servidor próprio, banco de dados, Docker ou instalação de dependências:

- **HTML5:** estrutura das páginas e conteúdo.
- **CSS3:** estilo, identidade visual, animações e versão responsiva.
- **JavaScript:** calculadora, interações e carregamento das estatísticas locais.
- **JSON:** armazenamento dos números e recordes exibidos no site.
- **GitHub Pages:** hospedagem e publicação.

### 📂 Estrutura de arquivos

```text
JOAO-RODRIGUES/
├── index.html            # Página principal
├── dados-corrida.json    # Estatísticas e recordes pessoais
├── dados-corrida.js      # Carregamento dos dados no navegador
├── strava-embed.html     # Espaço para o feed oficial do Strava
├── assets/
│   └── correndo.jpg      # Foto utilizada no site
├── .nojekyll             # Configuração de publicação estática
├── .gitignore            # Arquivos que não devem ser versionados
└── README.md             # Documentação do projeto
```

## 💻 Como executar localmente

Com o Python instalado, abra o terminal na pasta do projeto e execute:

```bash
python -m http.server 8000
```

No Windows, também pode utilizar `py -m http.server 8000`.

Depois, abra **http://localhost:8000** no navegador.

> Use um servidor local para testar: ao abrir `index.html` diretamente por `file://`, o navegador pode bloquear a leitura de `dados-corrida.json`.

## 🌍 Como publicar no GitHub Pages

1. Envie os arquivos do projeto para a **raiz do repositório**.
2. Acesse **Settings → Pages** no GitHub.
3. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Selecione a branch `main` e a pasta `/(root)`.
5. Salve e aguarde a publicação do GitHub Pages.

## 🔄 Atualização das estatísticas e do Strava

**Estatísticas e recordes:** os números exibidos vêm do arquivo `dados-corrida.json`. Para atualizá-los, basta editar esse arquivo e fazer um novo commit. **Esses contadores não são sincronizados automaticamente com a API do Strava.**

**Atividades recentes:** o projeto inclui o arquivo `strava-embed.html`, preparado para receber o **código de incorporação oficial do Strava**. Após inserir esse código, o feed pode mostrar novas atividades conforme as configurações de privacidade e a disponibilidade do widget do Strava. **A incorporação ainda precisa ser configurada pelo proprietário.**

🔒 **Segurança:** nenhuma senha, `Client Secret`, `Access Token` ou `Refresh Token` deve ser incluído no repositório público.

---

## 🤝 Bora acompanhar essa jornada?

Se você curte corrida, desafios, vida real e evolução sem comparação, será muito bem-vindo por aqui.

<div align="center">

**[🌐 Site](https://jones0611.github.io/JOAO-RODRIGUES/) · [🧡 Strava](https://www.strava.com/athletes/61749459) · [📸 Instagram](https://www.instagram.com/rodrigues.joaov/)**

**Um treino de cada vez. Um passo além. 💚**

Feito com dedicação e muitos quilômetros por **João Rodrigues**.

</div>
