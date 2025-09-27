import { ScrollView, Text, View, FlatList } from 'react-native';
import Banner from '../../Componentes/Banner';
import Cards from '../../Componentes/Cards';
import Cabecalho from '../../Componentes/Cabecalho';
import Pesquisa from '../../Componentes/Pesquisa';
import styles from "./style";
import { useState, useEffect } from 'react';

export default function Home() {

  const [elements, setElements] = useState([]);

  useEffect(() => {
    async function buscarElementos() {
      const url = 'https://raw.githubusercontent.com/Bowserinator/Periodic-Table-JSON/master/PeriodicTableJSON.json';
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
        }
      }
      const response = await fetch(url, options);
      const data = await response.json();
      setElements(data.elements);
    }

    buscarElementos();
  }, [])

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        <Cabecalho />
        <Pesquisa />
        <Banner />

        <View style={{ width: '88%' }}>
          <FlatList
            horizontal={true}
            data={elements}
            keyExtractor={(item) => item.number.toString()} // CORRIGIDO
            renderItem={({ item }) => (
              <Cards
                number={item.number}
                symbol={item.symbol}
                name={item.name}
                atomic_mass={item.atomic_mass}
                density={item.density}
                boil={item.boil}
                melt={item.melt}
                phase={item.phase}
                molar_heat={item.molar_heat}
                category={item.category}
                discovered_by={item.discovered_by}
                appearance={item.appearance}
              />
            )}
          />
        </View>

        <Text style={styles.autor}>Centro Paula Souza 2025 / @ Vinícius Novaes</Text>
        <Text style={styles.update}>Atualizado em 26/09/2025 </Text>
      </View>
    </ScrollView>
  );
}
