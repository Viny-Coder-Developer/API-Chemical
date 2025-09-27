import { View, Text, TouchableOpacity, Image } from "react-native-web";
import { useRoute } from "@react-navigation/native";
import { useNavigation } from "@react-navigation/native";
import styles from "./style";

export default function Detalhes() {
  const route = useRoute();
  const navigation = useNavigation();

  return (
    <View style={styles.Container}>
      <TouchableOpacity style={styles.ContainerElement}>
        <Text style={styles.primeiroTexto}>Nome: {route.params.name}</Text>
        <Text style={styles.texto}>Símbolo: {route.params.symbol}</Text>
        <Text style={styles.texto}>Nº Atômico: {route.params.number}</Text>
        <Text style={styles.texto}>Nº Massa: {route.params.atomic_mass}</Text>
        <Text style={styles.texto}>Densidade: {route.params.density}</Text>
        <Text style={styles.texto}>Ebulição: {route.params.boil}</Text>
        <Text style={styles.texto}>Fusão: {route.params.melt}</Text>
        <Text style={styles.texto}>Fase: {route.params.phase}</Text>
        <Text style={styles.texto}>Calor Molar: {route.params.molar_heat}</Text>
        <Text style={styles.texto}>Categoria: {route.params.category}</Text>
        <Text style={styles.texto}>Descoberto por: {route.params.discovered_by}</Text>
        <Text style={styles.ultimoTexto}>Aparência: {route.params.appearance}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.Botao} onPress={() => navigation.goBack()}>
        <Text style={styles.textBotao}>CLIQUE AQUI PARA VOLTAR</Text>
      </TouchableOpacity>
    </View>
  );
}