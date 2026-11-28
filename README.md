# Catalogo - Prova A2 de Desenvolvimento Hibrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products,
mostra o detalhe de cada produto com avaliacoes salvas no Firebase (Firestore) e permite favoritar.
A equipe saiu e o app nao roda mais.

## Aluno

- Nome: Eduardo Cutalo Moreira Borges Dias Sameiro
- Matricula: 1250116905

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

## Questao 1 - Defeitos que impediam o app de funcionar

| Arquivo | O que estava errado | Como corrigi |
|---|---|---|
| `App.js` | Importava `ProdutoScreen` de `./src/screens/ProdutoScreen` (arquivo inexistente) | Alterado o import e a rota `Detalhe` para `./src/screens/DetalheScreen` |
| `App.js` | O `FavoritosProvider` não envolvia o `NavigationContainer`, fazendo `useFavoritos()` retornar `null` | Envolvido o `NavigationContainer` com `<FavoritosProvider>` de `src/context/FavoritosContext.js` |
| `src/screens/ListaScreen.js` | Navegava passando `{ id: item.id }`, mas `DetalheScreen` lia `route.params.produtoId` | Alterado o parâmetro da navegação para `{ produtoId: item.id }` |

## Questao 2 - Avaliacoes no Firebase

- ID do meu projeto Firebase: eduardofirebase-cdab4
- Colecao utilizada no Cloud Firestore: `avaliacoes` (documentos com os campos `produtoId` numerico, `nota` de 1 a 5 e `comentario` em texto, exibidos na `DetalheScreen` via `src/services/avaliacoes.js`).

## Questao 3 - Credenciais fora do GitHub

| Arquivo | O que foi feito |
|---|---|
| `src/services/firebaseConfig.js` | Criado arquivo separado contendo apenas `export const firebaseConfig` com as credenciais do projeto Firebase (fora do controle de versao) |
| `src/services/firebase.js` | Removidas as credenciais fixas do codigo e adicionado `import { firebaseConfig } from './firebaseConfig'` |
| `.gitignore` | Adicionada a regra `src/services/firebaseConfig.js` (alem de `node_modules/`, `.expo/` e `.env*`) para garantir que o arquivo nunca seja enviado ao GitHub |

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| `src/services/sessao.js` | Token de sessão salvo em texto puro com `AsyncStorage` (exposto no `localStorage` no navegador) | Qualquer acesso ao navegador ou ataque XSS pode ler o token e sequestrar a sessão do usuário | Passado a usar `expo-secure-store` no mobile e armazenamento apenas em memória na Web, limpando a chave antiga do `AsyncStorage` |
| `src/screens/DetalheScreen.js` | `setInterval` criado no `useEffect` sem `clearInterval` na limpeza | Vazamento de memória (*memory leak*) e acúmulo contínuo de requisições à API em segundo plano mesmo após sair da tela | Armazenado o ID do timer e adicionado `return () => clearInterval(intervalo)` no cleanup do `useEffect` |

## Questao 5 - Carregando e erro na lista

| Arquivo | O que estava errado | Como corrigi |
|---|---|---|
| `src/api.js` | `listarProdutos()` e `buscarProduto()` nao verificavam `resposta.ok` em respostas HTTP de erro | Adicionada validacao `if (!resposta.ok) throw new Error(...)` para propagar falhas da API |
| `src/screens/ListaScreen.js` | Nao exibia indicador de carregamento nem tratava falha de rede/offline na busca dos produtos | Adicionados estados `carregando` e `erro`, exibindo `"Carregando..."` com `ActivityIndicator` durante a busca e mensagem de erro com botao *Tentar novamente* quando sem internet |
