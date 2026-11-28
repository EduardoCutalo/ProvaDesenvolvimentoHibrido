import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const CHAVE_TOKEN = 'token';
let tokenEmMemoria = null;

// Login simplificado: gera o token da sessao e armazena de forma segura (sem expor em localStorage)
export async function entrar(email) {
  const token = `tok_${email}_${Date.now()}`;
  await AsyncStorage.removeItem(CHAVE_TOKEN);

  if (Platform.OS === 'web') {
    tokenEmMemoria = token;
  } else {
    await SecureStore.setItemAsync(CHAVE_TOKEN, token);
  }

  return token;
}

export async function obterToken() {
  if (Platform.OS === 'web') {
    return tokenEmMemoria;
  }
  return SecureStore.getItemAsync(CHAVE_TOKEN);
}
