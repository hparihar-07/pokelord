import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function PokemonDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [pokemonData, setPokemonData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Detail");
  const [weaknesses, setWeaknesses] = useState<string[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await res.json();
        setPokemonData(data);

        const typeResponses = await Promise.all(
          data.types.map((t: any) => fetch(t.type.url))
        );
        const typeData = await Promise.all(typeResponses.map((r) => r.json()));
        const weakTo = new Set<string>();
        typeData.forEach((t) => {
          t.damage_relations.double_damage_from.forEach((d: any) =>
            weakTo.add(d.name)
          );
        });
        setWeaknesses(Array.from(weakTo));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading)
    return <ActivityIndicator size="large" style={{ marginTop: 100 }} />;
  if (!pokemonData) return <Text>Could not load Pokémon.</Text>;

  const mainImage =
    pokemonData.sprites.other["official-artwork"].front_default ||
    pokemonData.sprites.front_default;

  const tabs = ["Detail", "Type", "Stats", "Weakness"];
  const mainType = pokemonData.types[0].type.name;

  return (
    <LinearGradient
      colors={[getTypeColor(mainType), "#ffffff"]}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={styles.titleContainer}>
          <Text style={styles.name}>
            {pokemonData.name.charAt(0).toUpperCase() +
              pokemonData.name.slice(1)}
          </Text>
          <Text style={styles.number}>
            {pokemonData.id.toString().padStart(3, "0")}
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.imageCard,
          { backgroundColor: getTypeColor(mainType) + "80" },
        ]}
      >
        <Image source={{ uri: mainImage }} style={styles.mainImage} />
      </View>

      <View style={styles.tabsContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabButton, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.tabContent}>
        {activeTab === "Detail" && (
          <View style={styles.infoCard}>
            <Text style={styles.sectionTitle}>Basic Information</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Height</Text>
              <Text style={styles.infoValue}>{pokemonData.height / 10} m</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Weight</Text>
              <Text style={styles.infoValue}>{pokemonData.weight / 10} kg</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Base Experience</Text>
              <Text style={styles.infoValue}>
                {pokemonData.base_experience}
              </Text>
            </View>

            <Text style={[styles.sectionTitle, { marginTop: 15 }]}>
              Abilities
            </Text>
            <View style={styles.abilityList}>
              {pokemonData.abilities.map((a: any) => (
                <View key={a.ability.name} style={styles.abilityTag}>
                  <Text style={styles.abilityText}>{a.ability.name}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {activeTab === "Type" && (
          <View style={styles.infoCard}>
            <View style={styles.typeList}>
              {pokemonData.types.map((t: any) => (
                <View
                  key={t.type.name}
                  style={[
                    styles.typeTag,
                    { backgroundColor: getTypeColor(t.type.name) },
                  ]}
                >
                  <Text style={styles.typeText}>{t.type.name}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {activeTab === "Stats" && (
          <View style={styles.infoCard}>
            <Text style={styles.sectionTitle}>Base Stats</Text>
            {pokemonData.stats.map((s: any) => (
              <View key={s.stat.name} style={styles.statRow}>
                <Text style={styles.statLabel}>
                  {s.stat.name.toUpperCase()}
                </Text>
                <View style={styles.statBarContainer}>
                  <View
                    style={[
                      styles.statBar,
                      {
                        width: `${(s.base_stat / 200) * 100}%`,
                        backgroundColor: getStatColor(s.stat.name),
                      },
                    ]}
                  />
                </View>
                <Text style={styles.statValue}>{s.base_stat}</Text>
              </View>
            ))}
          </View>
        )}

        {activeTab === "Weakness" && (
          <View style={styles.infoCard}>
            <Text style={styles.sectionTitle}>Weak To</Text>
            <View style={styles.typeList}>
              {weaknesses.map((w) => (
                <View
                  key={w}
                  style={[styles.typeTag, { backgroundColor: getTypeColor(w) }]}
                >
                  <Text style={styles.typeText}>{w}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

function getTypeColor(type: string) {
  const colors: Record<string, string> = {
    grass: "#A7DB8D",
    fire: "#F5AC78",
    water: "#9DB7F5",
    bug: "#C6D16E",
    normal: "#C6C6A7",
    poison: "#B97FC9",
    electric: "#FAE078",
    ground: "#EBD69D",
    fairy: "#F4BDC9",
    fighting: "#D67873",
    rock: "#D1C17D",
    psychic: "#FA92B2",
    ice: "#BCE6E6",
    dragon: "#A27DFA",
    dark: "#A29288",
    steel: "#D1D1E0",
    ghost: "#A292BC",
    flying: "#C6B7F5",
    default: "#D3D3D3",
  };
  return colors[type] || colors.default;
}

function getStatColor(statName: string) {
  const colors: Record<string, string> = {
    hp: "#FF5959",
    attack: "#F5AC78",
    defense: "#FAE078",
    "special-attack": "#9DB7F5",
    "special-defense": "#A7DB8D",
    speed: "#FA92B2",
    default: "#A8A8A8",
  };
  return colors[statName] || colors.default;
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  backArrow: { fontSize: 30, color: "#2D2D2D" },
  titleContainer: { marginLeft: 20 },
  name: { fontSize: 28, fontWeight: "800", color: "#2D2D2D" },
  number: { fontSize: 16, color: "#666" },
  imageCard: {
    marginHorizontal: 20,
    borderRadius: 25,
    height: 280,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  mainImage: { width: 250, height: 250, resizeMode: "contain" },
  tabsContainer: {
    flexDirection: "row",
    marginHorizontal: 20,
    justifyContent: "space-around",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  tabButton: { paddingVertical: 10 },
  tabText: { fontWeight: "600", color: "#888", fontSize: 15 },
  activeTab: { borderBottomWidth: 3, borderBottomColor: "#2D2D2D" },
  activeTabText: { color: "#2D2D2D" },
  tabContent: { marginHorizontal: 20, marginTop: 15 },
  infoCard: {
    backgroundColor: "#bbf1b8ff",
    borderRadius: 20,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D2D2D",
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 5,
  },
  infoLabel: { fontSize: 15, color: "#777" },
  infoValue: { fontSize: 15, fontWeight: "600", color: "#2D2D2D" },
  abilityList: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  abilityTag: {
    backgroundColor: "#F2F2F2",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  abilityText: { fontWeight: "600", color: "#444" },
  typeList: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  typeTag: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  typeText: { fontWeight: "700", color: "#2D2D2D" },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  statLabel: { flex: 1, color: "#555", fontWeight: "600" },
  statBarContainer: {
    flex: 3,
    height: 8,
    backgroundColor: "#eee",
    borderRadius: 4,
    overflow: "hidden",
    marginHorizontal: 10,
  },
  statBar: { height: "100%", borderRadius: 4 },
  statValue: { width: 35, textAlign: "right", fontWeight: "600" },
});
