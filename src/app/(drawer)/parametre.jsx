import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../context/AuthContext";

// Exercice 2 : afficher l'utilisateur connecté et permettre de se déconnecter
export default function Parametre() {
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Paramètres</Text>

      <View style={styles.carte}>
        <Text style={styles.section}>Compte</Text>
        <Text>Nom : {user?.nom}</Text>
        <Text>Login : {user?.login}</Text>
      </View>

      <Pressable style={styles.bouton} onPress={logout}>
        <Text style={styles.texteBouton}>Se déconnecter</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F6FA", padding: 15 },
  titre: { fontSize: 25, fontWeight: "bold", marginBottom: 20 },
  carte: { backgroundColor: "white", padding: 15, marginBottom: 12, borderRadius: 10 },
  section: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  bouton: { backgroundColor: "#DC2626", padding: 15, borderRadius: 8, alignItems: "center" },
  texteBouton: { color: "white", fontWeight: "bold", fontSize: 16 }
});
