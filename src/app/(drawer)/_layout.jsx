import { useState } from "react";
import { router } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { Pressable, Text, View } from "react-native";
import { useAuth } from "../../context/AuthContext";
import { usePanier } from "../../store/panierStore";
import Animated, { ZoomIn } from "react-native-reanimated";

export default function DrawerLayout() {
  const { user, logout } = useAuth();
  // Sélecteurs qui renvoient un NOMBRE : pas de risque de boucle de rendus
  const nombreArticles = usePanier((state) =>
    state.articles.reduce((somme, a) => somme + a.quantite, 0)
  );
  // Exercice 4 : total du panier affiché à côté de « Bonjour … »
  const totalPanier = usePanier((state) =>
    state.articles.reduce((somme, a) => somme + a.prix * a.quantite, 0)
  );

  // État local : thème sombre activé ou non
  const [sombre, setSombre] = useState(false);

  const couleurFond = sombre ? "#1F2937" : "#F3F6FA";
  const couleurTexte = sombre ? "#F9FAFB" : "#111827";
  const couleurAccent = sombre ? "#60A5FA" : "#2563EB";
  const couleurDanger = sombre ? "#F87171" : "#DC2626";

  return (
    <Drawer
      screenOptions={({ route }) => ({
        drawerActiveTintColor: couleurAccent,
        drawerInactiveTintColor: couleurTexte,
        drawerStyle: { backgroundColor: couleurFond },
        headerStyle: { backgroundColor: couleurFond },
        headerTintColor: couleurTexte,
        // Titre à gauche : laisse la place aux boutons de droite sur petit écran
        headerTitleAlign: "left",
        headerRight: () => (
          <View style={{ flexDirection: "row", alignItems: "center", marginRight: 12, gap: 14 }}>
            {/* Panier : ouvre l'écran du panier, avec le nombre d'articles */}
            <Pressable
              onPress={() => router.push("/panier")}
              accessibilityLabel="Panier"
              style={({ pressed }) => ({
                width: 38,
                height: 38,
                borderRadius: 19,
                backgroundColor: sombre ? "#374151" : "#DBEAFE",
                borderWidth: 1.5,
                borderColor: couleurAccent,
                alignItems: "center",
                justifyContent: "center",
                // Effet « appui »
                transform: [{ scale: pressed ? 0.9 : 1 }]
              })}
            >
              <Text style={{ fontSize: 20 }}>🛒</Text>
              {nombreArticles > 0 && (
                // Badge posé sur le coin haut-droit du bouton
                // key = nombre : le badge « saute » (ZoomIn) à chaque ajout
                <Animated.View
                  key={nombreArticles}
                  entering={ZoomIn.springify()}
                  style={{
                    position: "absolute",
                    top: -6,
                    right: -6,
                    backgroundColor: couleurDanger,
                    borderRadius: 10,
                    minWidth: 20,
                    height: 20,
                    paddingHorizontal: 5,
                    alignItems: "center",
                    justifyContent: "center",
                    borderWidth: 2,
                    borderColor: couleurFond
                  }}
                >
                  <Text style={{ color: "white", fontSize: 11, fontWeight: "bold" }}>{nombreArticles}</Text>
                </Animated.View>
              )}
            </Pressable>
            <Pressable onPress={() => setSombre((s) => !s)} accessibilityLabel="Thème">
              <Text style={{ fontSize: 20 }}>{sombre ? "☀️" : "🌙"}</Text>
            </Pressable>
            {/* Inutile dans les onglets : on est déjà dans le catalogue */}
            {route.name !== "(tabs)" && (
              <Pressable onPress={() => router.navigate("/")} accessibilityLabel="Catalogue">
                <Text style={{ fontSize: 20 }}>🏠</Text>
              </Pressable>
            )}
            {/* Icône au lieu du texte « Déconnexion » : le header tient sur un téléphone */}
            <Pressable onPress={logout} accessibilityLabel="Déconnexion">
              <Text style={{ fontSize: 20 }}>🚪</Text>
            </Pressable>
          </View>
        )
      })}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{ drawerLabel: "Catalogue", title: "Bonjour " + (user?.nom ?? "") + (totalPanier > 0 ? " · " + totalPanier.toFixed(2) + " DH" : "") }}
      />

      <Drawer.Screen
        name="accueil"
        options={{ drawerLabel: "Accueil", title: "Accueil" }}
      />

      <Drawer.Screen
        name="parametre"
        options={{ drawerLabel: "Paramètres", title: "Paramètres" }}
      />

      <Drawer.Screen
        name="a-propos"
        options={{ drawerLabel: "À propos", title: "À propos" }}
      />
    </Drawer>
  );
}
