import { StyleSheet, View, Text } from 'react-native';
import renkler from '../constants/renkler';

export default function TakimimEkrani() {
  return (
    <View style={styles.ekran}>
      <Text style={styles.yazi}>Takımım</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: {
    flex: 1,
    backgroundColor: renkler.arkaPlan,
    justifyContent: 'center',
    alignItems: 'center',
  },
  yazi: {
    color: renkler.yazi,
    fontSize: 20,
  },
});
