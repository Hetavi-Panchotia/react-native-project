import { useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SurveyHistory() {
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("All");

  const [surveys, setSurveys] = useState([
    {
      id: "SRV001",
      site: "ABC Manufacturing",
      client: "Reliance",
      priority: "High",
    },
    {
      id: "SRV002",
      site: "Green Valley",
      client: "Adani",
      priority: "Medium",
    },
    {
      id: "SRV003",
      site: "Sunrise Mall",
      client: "DMart",
      priority: "Low",
    },
    {
      id: "SRV004",
      site: "Metro Station",
      client: "L&T",
      priority: "High",
    },
    {
      id: "SRV005",
      site: "City Hospital",
      client: "Apollo",
      priority: "Medium",
    },
  ]);

  const filteredSurveys = useMemo(() => {
    return surveys.filter((item) => {
      const matchesSearch =
        item.site.toLowerCase().includes(search.toLowerCase()) ||
        item.client.toLowerCase().includes(search.toLowerCase());

      const matchesPriority =
        priority === "All" || item.priority === priority;

      return matchesSearch && matchesPriority;
    });
  }, [search, priority, surveys]);

  function deleteSurvey(id) {
    Alert.alert(
      "Delete Survey",
      "Are you sure you want to delete this survey?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () =>
            setSurveys(
              surveys.filter(
                (item) => item.id !== id
              )
            ),
        },
      ]
    );
  }

  function viewSurvey(item) {
    Alert.alert(
      item.site,
      `Client: ${item.client}\nPriority: ${item.priority}`
    );
  }

  function renderSurvey({ item }) {
    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.site}>
            {item.site}
          </Text>

          <View
            style={[
              styles.badge,
              item.priority === "High"
                ? styles.high
                : item.priority === "Medium"
                ? styles.medium
                : styles.low,
            ]}
          >
            <Text style={styles.badgeText}>
              {item.priority}
            </Text>
          </View>
        </View>

        <Text style={styles.client}>
          {item.client}
        </Text>

        <Text style={styles.id}>
          {item.id}
        </Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.viewButton}
            onPress={() =>
              viewSurvey(item)
            }
          >
            <Ionicons
              name="eye-outline"
              size={18}
              color="#fff"
            />

            <Text style={styles.buttonText}>
              View
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() =>
              deleteSurvey(item.id)
            }
          >
            <Ionicons
              name="trash-outline"
              size={18}
              color="#fff"
            />

            <Text style={styles.buttonText}>
              Delete
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Survey History
      </Text>

      <Text style={styles.subtitle}>
        View previous surveys.
      </Text>

      <TextInput
        style={styles.search}
        placeholder="Search survey..."
        placeholderTextColor="#999"
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.filterRow}>
        {["All", "High", "Medium", "Low"].map(
          (item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.filter,
                priority === item &&
                  styles.selected,
              ]}
              onPress={() =>
                setPriority(item)
              }
            >
              <Text
                style={[
                  styles.filterText,
                  priority === item && {
                    color: "#fff",
                  },
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )
        )}
      </View>

      <FlatList
        data={filteredSurveys}
        keyExtractor={(item) => item.id}
        renderItem={renderSurvey}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <Ionicons
              name="document-text-outline"
              size={60}
              color="#bbb"
            />

            <Text style={styles.emptyText}>
              No surveys found.
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F2",
    paddingHorizontal: 18,
    paddingTop: 55,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#2D2D2D",
  },

  subtitle: {
    marginTop: 5,
    marginBottom: 20,
    color: "#777",
  },

  search: {
    height: 50,
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E8DED5",
    paddingHorizontal: 15,
    marginBottom: 15,
  },

  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  filter: {
    flex: 1,
    marginHorizontal: 3,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F3EEE9",
  },

  selected: {
    backgroundColor: "#6F4E37",
  },

  filterText: {
    color: "#6F4E37",
    fontWeight: "600",
    fontSize: 13,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8DED5",
    padding: 18,
    marginBottom: 15,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  site: {
    fontSize: 17,
    fontWeight: "700",
    color: "#2D2D2D",
    flex: 1,
  },

  client: {
    marginTop: 10,
    color: "#666",
    fontSize: 15,
  },

  id: {
    marginTop: 5,
    color: "#999",
    fontSize: 13,
  },

  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  high: {
    backgroundColor: "#D9534F",
  },

  medium: {
    backgroundColor: "#E6A23C",
  },

  low: {
    backgroundColor: "#6B8E5A",
  },

  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },

  buttonRow: {
    flexDirection: "row",
    marginTop: 18,
  },

  viewButton: {
    flex: 1,
    backgroundColor: "#6F4E37",
    height: 45,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginRight: 8,
  },

  deleteButton: {
    flex: 1,
    backgroundColor: "#B85450",
    height: 45,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 6,
  },

  empty: {
    alignItems: "center",
    marginTop: 80,
  },

  emptyText: {
    marginTop: 15,
    color: "#777",
    fontSize: 16,
  },
});