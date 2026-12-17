import { StyleSheet, View, Text } from 'react-native';
import renkler from '../constants/renkler';

export default function StatBar({ baslik, deger, renk }) {
  return (
    <View style={styles.kutu}>
      <View style={styles.satir}>
        <Text style={styles.baslik}>{baslik}</Text>
        <Text style={styles.deger}>{deger}</Text>
      </View>
      <View style={styles.cubukDis}>
        <View style={[styles.cubukIc, { width: `${deger}%`, backgroundColor: renk }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kutu: {
    marginBottom: 16,
  },
  satir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  baslik: {
    color: renkler.yazi,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  deger: {
    color: renkler.yazi,
    fontWeight: 'bold',
  },
  cubukDis: {
    height: 10,
    backgroundColor: renkler.gorselYeri,
    borderWidth: 1,
    borderColor: renkler.cerceve,
  },
  cubukIc: {
    height: '100%',
  },
});
