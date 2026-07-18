import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function Dashboard() {
  const router = useRouter();

  const recentSurveys = [
    {
      id: "1",
      site: "ABC Factory",
      client: "Reliance",
      priority: "High",
      date: "18 July 2026",
    },
    {
      id: "2",
      site: "Green Farm",
      client: "Adani",
      priority: "Medium",
      date: "17 July 2026",
    },
    {
      id: "3",
      site: "Solar Plant",
      client: "Tata",
      priority: "Low",
      date: "16 July 2026",
    },
  ];

  const quickActions = [
    {
      title: "New Survey",
      icon: "assignment",
      route: "/new-survey",
      color: "#43A047",
    },
    {
      title: "Camera",
      icon: "photo-camera",
      route: "/camera",
      color: "#1976D2",
    },
    {
      title: "Contacts",
      icon: "contacts",
      route: "/contacts",
      color: "#8E24AA",
    },
    {
      title: "Location",
      icon: "location-on",
      route: "/location",
      color: "#FB8C00",
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}

      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Welcome 👋</Text>
          <Text style={styles.name}>Hetavi Panchotia</Text>
        </View>

        <MaterialIcons
          name="account-circle"
          size={60}
          color="#2E7D32"
        />
      </View>

      {/* Student Details */}

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Student Details</Text>

        <Text style={styles.info}>📚 Smart Field Survey App</Text>

        <Text style={styles.info}>🎓 Semester 2</Text>

        <Text style={styles.info}>🏫 Swaminarayan University</Text>
      </View>

      {/* Survey Count */}

      <View style={styles.countCard}>
        <Text style={styles.countNumber}>12</Text>

        <Text style={styles.countText}>Today's Surveys</Text>
      </View>

      {/* Quick Actions */}

      <Text style={styles.sectionTitle}>
        Quick Actions
      </Text>

      <View style={styles.grid}>
        {quickActions.map((item) => (
          <TouchableOpacity
            key={item.title}
            style={styles.actionCard}
            onPress={() => router.push(item.route)}
          >
            <MaterialIcons
              name={item.icon}
              size={40}
              color={item.color}
            />

            <Text style={styles.actionText}>
              {item.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Recent Survey */}

      <Text style={styles.sectionTitle}>
        Recent Surveys
      </Text>

      {recentSurveys.map((survey) => (
        <View
          key={survey.id}
          style={styles.surveyCard}
        >
          <View>
            <Text style={styles.site}>
              {survey.site}
            </Text>

            <Text style={styles.client}>
              Client : {survey.client}
            </Text>

            <Text style={styles.date}>
              {survey.date}
            </Text>
          </View>

          <View
            style={[
              styles.badge,
              {
                backgroundColor:
                  survey.priority === "High"
                    ? "#E53935"
                    : survey.priority === "Medium"
                    ? "#FB8C00"
                    : "#43A047",
              },
            ]}
          >
            <Text style={styles.badgeText}>
              {survey.priority}
            </Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7F5",
    padding: 18,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },

  welcome: {
    fontSize: 18,
    color: "#555",
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2E7D32",
  },

  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    marginBottom: 18,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  info: {
    fontSize: 16,
    marginBottom: 8,
  },

  countCard: {
    backgroundColor: "#2E7D32",
    borderRadius: 18,
    padding: 25,
    alignItems: "center",
    marginBottom: 25,
  },

  countNumber: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#fff",
  },

  countText: {
    fontSize: 18,
    color: "#fff",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  actionCard: {
    width: "47%",
    backgroundColor: "#fff",
    borderRadius: 16,
    alignItems: "center",
    padding: 22,
    marginBottom: 15,
    elevation: 3,
  },

  actionText: {
    marginTop: 12,
    fontWeight: "600",
    fontSize: 16,
  },

  surveyCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    elevation: 2,
  },

  site: {
    fontSize: 18,
    fontWeight: "bold",
  },

  client: {
    color: "#555",
    marginTop: 4,
  },

  date: {
    color: "#888",
    marginTop: 5,
  },

  badge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },

  badgeText: {
    color: "#fff",
    fontWeight: "bold",
  },
});