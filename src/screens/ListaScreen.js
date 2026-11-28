import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { listarProdutos } from '../api';
import { useFavoritos } from '../context/FavoritosContext';

export default function ListaScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const { favoritos, alternarFavorito } = useFavoritos();

  const carregarProdutos = useCallback(() => {
    setCarregando(true);
    setErro(null);
    listarProdutos()
      .then((dados) => {
        setProdutos(dados);
      })
      .catch(() => {
        setErro('Sem conexão com a internet. Não foi possível carregar os produtos.');
      })
      .finally(() => {
        setCarregando(false);
      });
  }, []);

  useEffect(() => {
    carregarProdutos();
  }, [carregarProdutos]);

  if (carregando) {
    return (
      <View style={styles.centralizado}>
        <ActivityIndicator size="large" />
        <Text style={styles.mensagem}>Carregando...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centralizado}>
        <Text style={styles.erro}>{erro}</Text>
        <Pressable style={styles.botao} onPress={carregarProdutos}>
          <Text style={styles.textoBotao}>Tentar novamente</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      data={produtos}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <Pressable
          style={styles.item}
          onPress={() => navigation.navigate('Detalhe', { produtoId: item.id })}
        >
          <Text style={styles.titulo}>{item.title}</Text>
          <Text>R$ {item.price}</Text>
          <Pressable
            onPress={(e) => {
              e?.stopPropagation?.();
              alternarFavorito(item.id);
            }}
          >
            <Text>{favoritos.includes(item.id) ? '★ Favorito' : '☆ Favoritar'}</Text>
          </Pressable>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  titulo: { fontSize: 16, fontWeight: 'bold' },
  centralizado: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  mensagem: { marginTop: 8, fontSize: 16 },
  erro: { color: '#b00020', fontSize: 16, textAlign: 'center', marginBottom: 12 },
  botao: { backgroundColor: '#1976d2', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 6 },
  textoBotao: { color: '#fff', fontWeight: 'bold' },
});
