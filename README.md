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

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| `src/services/sessao.js` | Token de sessão salvo em texto puro com `AsyncStorage` (exposto no `localStorage` no navegador) | Qualquer acesso ao navegador ou ataque XSS pode ler o token e sequestrar a sessão do usuário | Passado a usar `expo-secure-store` no mobile e armazenamento apenas em memória na Web, limpando a chave antiga do `AsyncStorage` |
| `src/screens/DetalheScreen.js` | `setInterval` criado no `useEffect` sem `clearInterval` na limpeza | Vazamento de memória (*memory leak*) e acúmulo contínuo de requisições à API em segundo plano mesmo após sair da tela | Armazenado o ID do timer e adicionado `return () => clearInterval(intervalo)` no cleanup do `useEffect` |
