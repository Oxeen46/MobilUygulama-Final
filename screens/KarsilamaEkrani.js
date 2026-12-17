import { StyleSheet, View, Text } from 'react-native';
import Buton from '../components/Buton';
import renkler from '../constants/renkler';

export default function KarsilamaEkrani({ navigation }) {
  return (
    <View style={styles.ekran}>
      <Text style={styles.yazi}>Karşılama</Text>
      <Buton baslik="Takımını Kur" onPress={() => navigation.navigate('Ana')} />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: {
    flex: 1,
    backgroundColor: renkler.arkaPlan,
    justifyContent: 'center',
    padding: 24,
  },
  yazi: {
    color: renkler.yazi,
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 24,
  },
});
