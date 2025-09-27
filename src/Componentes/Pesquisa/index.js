import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import styles from "./style";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function Pesquisa() {

  const [pesquisa, setPesquisa] = useState('');
  const navigation = useNavigation();

  function testeBotao() {
    console.log(pesquisa)
  }

  return (

    <View style={styles.ContainerSearch}>

      <TextInput onChangeText={(texto) => setPesquisa(texto)} style={styles.InputSearch} placeholder="Digite o elemento quimíco que deseja buscar"></TextInput>

      <TouchableOpacity onPress={()=> navigation.navigate('Pesquisa', {pesquisa})} style={{ marginLeft: -40 }}>
        <FontAwesome5 style={styles.lupa} name="search" size={24} color="black" />
      </TouchableOpacity>

    </View>

  );
}