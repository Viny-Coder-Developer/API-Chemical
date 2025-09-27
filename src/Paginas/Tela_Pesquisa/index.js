import { ScrollView, View, Text, FlatList } from 'react-native'
import { useRoute } from '@react-navigation/native'
import styles from "./style";
import { useEffect, useState } from 'react';

export default function PesquisarElementos() {

    const route = useRoute();
    const [elements, setElements] = useState([]);

    useEffect(() => {
        async function buscarElementos() {
            const url = "https://raw.githubusercontent.com/Bowserinator/Periodic-Table-JSON/master/PeriodicTableJSON.json";

            try {
                const response = await fetch(url);
                const data = await response.json();
                const resultado = data.elements.filter((item) =>
                    item.name.toLowerCase().includes(route.params.pesquisa.toLowerCase())
                );

                console.log(resultado);
                setElements(resultado);

            } catch (error) {
                console.error("Erro ao buscar elementos:", error);
            }
        }

        buscarElementos();
    }, []);

    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.Container}>
                <FlatList
                    data={elements}
                    keyExtractor={(item) => item.number.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.ContainerElement}>
                            <Text style={styles.primeiroTexto}> {item.name} ({item.symbol}) </Text>
                            <Text style={styles.texto}>Nº Atômico: {item.number} </Text>
                            <Text style={styles.texto}>Nº Massa: {item.atomic_mass} </Text>
                            <Text style={styles.texto}>Densidade: {item.density}</Text>
                            <Text style={styles.texto}>Ebulição: {item.boil}</Text>
                            <Text style={styles.texto}>Fusão: {item.melt}</Text>
                            <Text style={styles.texto}>Fase: {item.phase}</Text>
                            <Text style={styles.texto}>Calor Molar: {item.molar_heat}</Text>
                            <Text style={styles.texto}>Categoria: {item.category}</Text>
                            <Text style={styles.texto}>Descoberto por: {item.discovered_by}</Text>
                            <Text style={styles.ultimoTexto}>Aparência: {item.appearance}</Text>
                        </View>

                    )}
                />
            </View>
        </ScrollView>
    )
}