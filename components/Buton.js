import { StyleSheet, Pressable, Text } from 'react-native';
import renkler from '../constants/renkler';

export default function Buton({ baslik, onPress, pasif }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={pasif}
      style={({ pressed }) => [styles.buton, pressed && { opacity: 0.7 }, pasif && styles.pasif]}
    >
      <Text style={styles.yazi}>{baslik}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buton: {
    backgroundColor: renkler.vurgu,
    borderWidth: 2,
    borderColor: renkler.cerceve,
    padding: 16,
  },
  pasif: {
    opacity: 0.4,
  },
  yazi: {
    color: renkler.butonYazi,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
});
