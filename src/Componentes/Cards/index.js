import React from 'react'
import { View, TouchableOpacity, Image, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './style';

export default function Cards({ name, symbol, number, atomic_mass, density, boil, melt, phase, molar_heat, category, discovered_by, appearance }) {

  const navigation = useNavigation();
  return (
    <TouchableOpacity style={styles.Container} onPress={() => navigation.navigate('Detalhes', { number, symbol, name, atomic_mass, density, boil, melt, phase, molar_heat, category, discovered_by, appearance })} >

      <Text style={styles.number}>{number}</Text>
      <Text style={styles.symbol}>{symbol}</Text>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.atomic_mass}>{atomic_mass}</Text>
      <Text style={styles.text}>{density}</Text>
      <Text style={styles.text}>{boil}</Text>
      <Text style={styles.text}>{melt}</Text>
      <Text style={styles.text}>{phase}</Text>
      <Text style={styles.text}>{molar_heat}</Text>
      <Text style={styles.text}>{category}</Text>
      <Text style={styles.descoberta}>{discovered_by}</Text>
      <Text style={styles.aparencia}>{appearance}</Text>

    </TouchableOpacity>
  );
}