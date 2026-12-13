import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn, FadeInRight, FadeOutLeft, LinearTransition, ZoomIn } from "react-native-reanimated";
import { usePanier } from "../store/panierStore";
import { useAuth } from "../context/AuthContext";

export default function Panier() {
  // Chaque sélecteur lit UNE seule chose du store
  const articles = usePanier((state) => state.articles);
  const ajouter = usePanier((state) => state.ajouter);
  const diminuer = usePanier((state) => state.diminuer);
  const retirer = usePanier((state) => state.retirer);
  const vider = usePanier((state) => state.vider);

  const { user } = useAuth(); // l'utilisateur vient toujours du contexte
  const [message, setMessage] = useState("");

  // Le total est calculé, pas stocké
  let total = 0;
  for (const a of articles) {
    total = total + a.prix * a.quantite;
  }

  function commander() {
    setMessage("Commande validée pour " + user?.nom + " : " + total.toFixed(2) + " DH");
    vider();
  }

  if (articles.length === 0) {
    return (
      <Animated.View entering={FadeIn.duration(400)} style={styles.vide}>
        <Animated.Text entering={ZoomIn.springify()} style={styles.iconeVide}>🛒</Animated.Text>
        <Text style={styles.titre}>Votre panier est vide</Text>
        {message !== "" && (
          <Animated.Text entering={ZoomIn.delay(150).springify()} style={styles.succes}>
            ✅ {message}
          </Animated.Text>
        )}
      </Animated.View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Animated.FlatList : les lignes restantes glissent en place quand une ligne disparaît */}
      <Animated.FlatList
        data={articles}
        keyExtractor={(item) => String(item.id)}
        itemLayoutAnimation={LinearTransition.springify()}
        renderItem={({ item, index }) => (
          <Animated.View
            entering={FadeInRight.delay(index * 60).springify()}
            exiting={FadeOutLeft}
            style={styles.ligne}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.nom}>{item.nom}</Text>
              <Text>
                {item.prix} DH x {item.quantite} = {(item.prix * item.quantite).toFixed(2)} DH
              </Text>
            </View>

            <Pressable style={styles.petitBouton} onPress={() => diminuer(item.id)}>
              <Text style={styles.texteBouton}>-</Text>
            </Pressable>
            {/* key = quantité : le chiffre rebondit à chaque changement */}
            <Animated.Text key={item.quantite} entering={ZoomIn.springify()} style={styles.quantite}>
              {item.quantite}
            </Animated.Text>
            <Pressable style={styles.petitBouton} onPress={() => ajouter(item)}>
              <Text style={styles.texteBouton}>+</Text>
            </Pressable>
            <Pressable onPress={() => retirer(item.id)}>
              <Text style={styles.supprimer}>Supprimer</Text>
            </Pressable>
          </Animated.View>
        )}
      />

      {/* Le total réapparaît en fondu quand il change */}
      <Animated.Text key={total} entering={FadeIn.duration(300)} style={styles.total}>
        Total : {total.toFixed(2)} DH
      </Animated.Text>

      <Pressable style={({ pressed }) => [styles.bouton, pressed && styles.appuye]} onPress={commander}>
        <Text style={styles.texteBouton}>Commander</Text>
      </Pressable>
      <Pressable style={({ pressed }) => [styles.bouton, styles.boutonVider, pressed && styles.appuye]} onPress={vider}>
        <Text style={styles.texteBouton}>Vider le panier</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#F3F6FA" },
  vide: { flex: 1, justifyContent: "center", alignItems: "center", padding: 25 },
  titre: { fontSize: 20, fontWeight: "bold", color: "#172B4D" },
  succes: { color: "#16A34A", marginTop: 15, textAlign: "center" },
  ligne: { flexDirection: "row", alignItems: "center", backgroundColor: "white", padding: 12, borderRadius: 8, marginBottom: 10, gap: 8 },
  nom: { fontWeight: "bold", fontSize: 16, color: "#172B4D" },
  petitBouton: { backgroundColor: "#1D4ED8", width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  quantite: { fontSize: 16, fontWeight: "bold", minWidth: 20, textAlign: "center" },
  supprimer: { color: "#DC2626", marginLeft: 6 },
  total: { fontSize: 20, fontWeight: "bold", textAlign: "right", marginVertical: 15, color: "#172B4D" },
  bouton: { backgroundColor: "#1D4ED8", padding: 15, borderRadius: 8, alignItems: "center" },
  boutonVider: { backgroundColor: "#DC2626", marginTop: 10, marginBottom: 20 },
  texteBouton: { color: "white", fontWeight: "bold", fontSize: 16 },
  iconeVide: { fontSize: 64, marginBottom: 10 },
  appuye: { transform: [{ scale: 0.97 }], opacity: 0.9 },
});
