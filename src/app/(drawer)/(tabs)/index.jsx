import { router } from "expo-router";
import { Button, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { articles, calculerTTC, versPanier } from "@/data/articles";
import { useAuth } from "../../../context/AuthContext";
import { usePanier } from "../../../store/panierStore";
import Animated, { FadeInDown, ZoomIn } from "react-native-reanimated";

// Exercice 2 : le bouton lit seulement la quantité de SON article dans le store
function BoutonAjouter({ article }) {
  const ajouter = usePanier((state) => state.ajouter);
  const quantite = usePanier(
    (s) => s.articles.find((a) => a.id === article.code)?.quantite ?? 0
  );

  return (
    <Pressable
      style={({ pressed }) => [
        styles.boutonAjouter,
        quantite > 0 && styles.boutonDejaAjoute,
        pressed && styles.appuye
      ]}
      onPress={() => ajouter(versPanier(article))}
    >
      {/* key change à chaque ajout : le texte « rebondit » (ZoomIn) */}
      <Animated.Text key={quantite} entering={ZoomIn.springify()} style={styles.texteBouton}>
        {quantite > 0 ? "✓ Déjà dans le panier (" + quantite + ")" : "Ajouter au panier"}
      </Animated.Text>
    </Pressable>
  );
}

export default function Accueil() {

  const { user } = useAuth();

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.titre}>
        Catalogue EMSI
      </Text>

      {user?.role === "admin" && (
        <View style={styles.bouton}>
          <Button
            title="Voir les clients"
            onPress={() => router.push("/clients")}
          />
        </View>
      )}

      {articles.map((a, index) => (
        // Animation : les cartes glissent du bas, l'une après l'autre
        <Animated.View key={a.code} entering={FadeInDown.delay(index * 70).springify()}>
          <Pressable
            onPress={() => router.push({ pathname: "/details", params: { code: a.code } })}
            // Effet « appui » : la carte rétrécit légèrement quand on la touche
            style={({ pressed }) => [styles.carte, pressed && styles.appuye]}
          >
            <Text style={{ fontWeight: "bold" }}>{a.nom}</Text>
            <Text>{a.famille} — {a.gamme}</Text>
            <Text style={styles.prix}>{calculerTTC(a)} DH</Text>
            <BoutonAjouter article={a} />
          </Pressable>
        </Animated.View>
      ))}


    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F3F6FA",
    padding: 15
  },

  titre: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20
  },

  bouton: {
    marginBottom: 20
  },

  carte: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 12,
    borderRadius: 10
  },

  prix: { fontSize: 16, fontWeight: "bold", color: "#1D4ED8", marginTop: 4 },
  boutonAjouter: { backgroundColor: "#1D4ED8", padding: 10, borderRadius: 8, alignItems: "center", marginTop: 8 },
  boutonDejaAjoute: { backgroundColor: "#16A34A" },
  texteBouton: { color: "white", fontWeight: "bold" },
  appuye: { transform: [{ scale: 0.97 }], opacity: 0.9 },

  nom: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8
  }

});