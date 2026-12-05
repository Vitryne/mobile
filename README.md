<div align="center">

<img src="https://raw.githubusercontent.com/Vitryne/.github/main/assets/logotipoGradiente.png" width="280" alt="Logo da Vitryne" />

# Mobile da plataforma Vitryne

Aplicativo do consumidor: descoberta de lojas e produtos, compra e acompanhamento dos pedidos.

[![Stack](https://skillicons.dev/icons?i=react,ts)](https://skillicons.dev)

</div>

---

## 📖 Visão geral

O aplicativo da Vitryne é usado pelos consumidores para descobrir lojas, explorar produtos, montar a sacola, fechar o pedido e acompanhar o status de cada compra. Ele consome a API disponibilizada pelo [backend](https://github.com/Vitryne/backend).

---

## 🛠️ Stack

- [Expo](https://expo.dev/) SDK 58
- [React Native](https://reactnative.dev/) 0.88
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [React Navigation](https://reactnavigation.org/) 7
- [Prettier](https://prettier.io/) e [ESLint](https://eslint.org/)

---

## 🚀 Começando

### Pré-requisitos

- [Node.js](https://nodejs.org/pt-br) na versão do arquivo `.nvmrc` (24)
- npm, que já vem com o Node
- O app [Expo Go](https://expo.dev/go) no celular, ou um emulador Android

Com o [nvm](https://github.com/nvm-sh/nvm), basta rodar `nvm use` na raiz do projeto. O Expo roda pelo `npx expo`, sem instalação global.

### Executando

```bash
git clone https://github.com/Vitryne/mobile.git
cd mobile

npm install
cp .env.example .env

npx expo start
```

Para usar a API local, suba o [backend](https://github.com/Vitryne/backend) antes.

---

## 📜 Scripts

| Comando | O que faz |
| --- | --- |
| `npm start` | Sobe o servidor do Expo |
| `npm run android` | Gera e abre o build nativo no Android |
| `npm run ios` | Gera e abre o build nativo no iOS |
| `npm run web` | Abre o app no navegador |
| `npm run lint` | Verifica o código com o ESLint |
| `npm run typecheck` | Verifica os tipos com o TypeScript |
| `npm run format` | Formata o código com o Prettier |
| `npm run format:check` | Verifica a formatação sem alterar arquivos |

A formatação e o lint rodam sozinhos a cada commit, por um hook de pre-commit (`husky` + `lint-staged`). O hook é instalado no `npm install`.

---

## ⚙️ Variáveis de ambiente

As variáveis usadas pelo projeto estão listadas em `.env.example`. Copie o arquivo para `.env` e preencha com os valores do seu ambiente. O `.env` não é versionado.

| Variável | Descrição | Sem valor |
| --- | --- | --- |
| `EXPO_PUBLIC_API_URL` | URL base da API. Em dispositivo físico, use o IP da máquina na rede local. Em produção: `https://parceiros.vitrynes.com/api` | `http://10.0.2.2:8080` no emulador Android e `http://localhost:8080` nos demais |

Variáveis com prefixo `EXPO_PUBLIC_` são incorporadas ao aplicativo: nunca coloque segredos nelas.

Os builds nativos (`npm run android` e os builds do EAS) bloqueiam HTTP sem TLS (`usesCleartextTraffic: false` no `app.json`), então só falam com a API por HTTPS.

---

## 📦 Gerando o APK

Os builds são feitos no [EAS Build](https://docs.expo.dev/build/introduction/), com os perfis do `eas.json`:

| Perfil | Gera | API |
| --- | --- | --- |
| `preview` | APK para instalar direto no celular | `https://parceiros.vitrynes.com/api` |
| `production` | AAB, para a Play Store | `https://parceiros.vitrynes.com/api` |

```bash
npx eas-cli build --profile preview --platform android
```

É preciso estar logado (`npx eas-cli login`) numa conta com acesso ao projeto no Expo. Ao fim do build, o EAS mostra o link para baixar o APK.

---

## 🔄 Fluxo de trabalho

- A branch padrão é a `dev`. Toda tarefa sai dela e volta para ela por pull request.
- Nomes de branch, mensagens de commit e títulos de PR seguem o [guia de contribuição da organização](https://github.com/Vitryne/.github/blob/main/CONTRIBUTING.md).

---

## 📚 Documentação

A documentação da plataforma, incluindo arquitetura, regras de negócio e decisões técnicas, está no [repositório de documentação](https://github.com/Vitryne/docs).

---

## 🌐 Ecossistema

| Repositório | Descrição |
| --- | --- |
| [Backend](https://github.com/Vitryne/backend) | API da plataforma |
| [Frontend](https://github.com/Vitryne/frontend) | Portal do parceiro (web) |
| [Mobile](https://github.com/Vitryne/mobile) | Aplicativo do consumidor |
| [Docs](https://github.com/Vitryne/docs) | Documentação técnica |

---

## 📄 Licença

Este projeto está licenciado sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE).
