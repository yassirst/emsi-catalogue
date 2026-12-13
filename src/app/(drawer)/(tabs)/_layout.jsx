import { Tabs } from "expo-router";
import { useAuth } from "../../../context/AuthContext";
export default function TabsLayout() {
  const { user } = useAuth();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#2563EB",
        // Le header (☰, Bonjour, Déconnexion) est celui du Drawer
        headerShown: false
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Articles" }}
      />

      {/* Exercice 4 : onglet réservé aux administrateurs */}
      <Tabs.Protected guard={user?.role === "admin"}>
        <Tabs.Screen
          name="clients"
          options={{ title: "Clients" }}
        />
      </Tabs.Protected>

      <Tabs.Screen
        name="profile"
        options={{ title: "Profil" }}
      />

      <Tabs.Screen
        name="fournisseurs"
        options={{ title: "Fournisseurs" }}
      />
    </Tabs>
  );
}
