import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { useAuth } from "../../context/AuthContext";

const raccourcis = [
  { titre: "Articles", description: "Parcourir le catalogue", chemin: "/" },
  { titre: "Clients", description: "Suivre le crédit des clients", chemin: "/clients", adminSeulement: true },
  { titre: "Fournisseurs", description: "Voir l'état des fournisseurs", chemin: "/fournisseurs" },
  { titre: "Profil", description: "Coordonnées et statistiques", chemin: "/profile" }
];

export default function Accueil() {

  const { user } = useAuth();

  // Les clients sont réservés aux administrateurs
  const visibles = raccourcis.filter(r => !r.adminSeulement || user?.role === "admin");

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.titre}>
        Catalogue EMSI
      </Text>

      {visibles.map(r => (
        <Pressable
          key={r.chemin}
          onPress={() => router.navigate(r.chemin)}
          style={styles.carte}
        >
          <Text style={styles.nom}>{r.titre}</Text>
          <Text>{r.description}</Text>
        </Pressable>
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

  carte: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 12,
    borderRadius: 10
  },

  nom: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8
  }

});
