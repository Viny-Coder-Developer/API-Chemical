import { View, Text, Image } from 'react-native';
import styles from "./style";

export default function Banner() {
  return (

    <View>
      <Text style={styles.textBanner}>Tabela Periódica</Text>
      <Image style={styles.imageBanner} source={require('../Img/Tabela Periódica.png')} />
    </View>

  );
}