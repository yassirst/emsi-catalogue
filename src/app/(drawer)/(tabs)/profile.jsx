import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { articles, getEtatStock } from "@/data/articles";
import { clients, getEtatCredit } from "@/data/client";
import { fournisseurs } from "@/data/fournisseurs";
import { useAuth } from "../../../context/AuthContext";

export default function Profile() {

  const { user, logout } = useAuth(); // l'utilisateur connecté vient du contexte

  // À la déconnexion, user devient null juste avant le retrait de l'écran
  const nom = user?.nom ?? "";

  // Statistiques du catalogue
  const ruptures = articles.filter(a => getEtatStock(a) === "Rupture").length;
  const stockFaible = articles.filter(a => getEtatStock(a) === "Stock faible").length;
  const clientsBloques = clients.filter(c => getEtatCredit(c) === "Bloqué").length;
  const fournisseursActifs = fournisseurs.filter(f => f.actif).length;

  return (
    <ScrollView style={styles.container}>

      <View style={styles.entete}>
        <View style={styles.avatar}>
          <Text style={styles.initiales}>
            {nom.split(" ").map(m => m[0]).join("").slice(0, 2)}
          </Text>
        </View>
        <Text style={styles.nom}>{nom}</Text>
        <Text>Connecté en tant que : {user?.login}</Text>
      </View>

      <View style={styles.carte}>
        <Text style={styles.section}>Coordonnées</Text>
        <Text>Email : {user?.login}@emsi.ma</Text>
        <Text>Rôle : {user?.role}</Text>
      </View>

      <View style={styles.carte}>
        <Text style={styles.section}>Statistiques</Text>
        <Text>Articles : {articles.length}</Text>
        <Text>Articles en rupture : {ruptures}</Text>
        <Text>Articles en stock faible : {stockFaible}</Text>
        <Text>Clients : {clients.length}</Text>
        <Text>Clients bloqués : {clientsBloques}</Text>
        <Text>Fournisseurs actifs : {fournisseursActifs} / {fournisseurs.length}</Text>
      </View>

      <Pressable style={[styles.bouton, styles.boutonDeconnexion]} onPress={logout}>
        <Text style={styles.texteBouton}>Se déconnecter</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F3F6FA",
    padding: 15
  },

  entete: {
    alignItems: "center",
    marginBottom: 20
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10
  },

  initiales: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold"
  },

  nom: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 4
  },

  carte: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 12,
    borderRadius: 10
  },

  section: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8
  },

  bouton: {
    padding: 15,
    borderRadius: 8,
    alignItems: "center"
  },

  boutonDeconnexion: {
    backgroundColor: "#DC2626",
    marginTop: 12,
    marginBottom: 30
  },

  texteBouton: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16
  }

});
