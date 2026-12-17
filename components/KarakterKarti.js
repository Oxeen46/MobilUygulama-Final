import { StyleSheet, Pressable, View, Text, Image } from 'react-native';
import renkler, { zorlukRenkleri } from '../constants/renkler';

export default function KarakterKarti({ karakter, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.kart}>
      {/* Gorsel yuklenmezse arkadaki gri kutu gorunur */}
      <Image source={{ uri: karakter.image }} style={styles.gorsel} />
      <View style={styles.bilgi}>
        <Text style={styles.ad}>{karakter.name}</Text>
        <Text style={styles.rol}>{karakter.role}</Text>
        <Text style={[styles.zorluk, { backgroundColor: zorlukRenkleri[karakter.difficulty] }]}>
          {karakter.difficulty}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: renkler.kart,
    borderWidth: 2,
    borderColor: renkler.cerceve,
    padding: 10,
    marginBottom: 12,
  },
  gorsel: {
    width: 72,
    height: 72,
    backgroundColor: renkler.gorselYeri,
    borderWidth: 1,
    borderColor: renkler.cerceve,
  },
  bilgi: {
    flex: 1,
    marginLeft: 12,
  },
  ad: {
    color: renkler.yazi,
    fontSize: 16,
    fontWeight: 'bold',
  },
  rol: {
    color: renkler.sonukYazi,
    marginTop: 2,
  },
  zorluk: {
    alignSelf: 'flex-start',
    color: renkler.butonYazi,
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 6,
  },
});
