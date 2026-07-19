import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function Dashboard() {
  const router = useRouter();

  const quickActions = [
    {
      title: "New Survey",
      icon: "add-outline",
      route: "/survey",
    },
    {
      title: "Camera",
      icon: "camera-outline",
      route: "/camera",
    },
    {
      title: "Contacts",
      icon: "people-outline",
      route: "/contacts",
    },
    {
      title: "Location",
      icon: "location-outline",
      route: "../location",
    },
  ];

  const recentSurvey = [
    {
      id: 1,
      site: "Crude Manufacturing",
      client: "Reliance Industries",
      priority: "High",
      date: "18 Jul 2026",
    },
    {
      id: 2,
      site: "Solar Power Plant",
      client: "Adani Green",
      priority: "Medium",
      date: "17 Jul 2026",
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 30 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}

      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome Back</Text>

          <Text style={styles.username}>
            Hetavi
          </Text>
        </View>

        <View style={styles.profile}>
          <Image
            source={require('@/assets/images/cat 2.jpg')}
            style={{ width: 40, height: 40, borderRadius: 20 }}
          />
        </View>
      </View>

      {/* Student Card */}

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          Student Details
        </Text>

        <View style={styles.row}>
          <MaterialIcons
            name="person"
            size={20}
            color="#6F4E37"
          />
          <Text style={styles.info}>
            Hetavi Panchotia
          </Text>
        </View>

        <View style={styles.row}>
          <Ionicons
            name="school-outline"
            size={20}
            color="#6F4E37"
          />
          <Text style={styles.info}>
            Semester 2
          </Text>
        </View>

        <View style={styles.row}>
          <Ionicons
            name="business-outline"
            size={20}
            color="#6F4E37"
          />
          <Text style={styles.info}>
            Swaminarayan University
          </Text>
        </View>
      </View>

      {/* Survey Count */}

      <View style={styles.countCard}>
        <Text style={styles.count}>12</Text>

        <Text style={styles.countLabel}>
          Today's Surveys
        </Text>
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
            <Ionicons
              name={item.icon}
              size={28}
              color="#6F4E37"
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

      {recentSurvey.map((item) => (
        <View
          key={item.id}
          style={styles.surveyCard}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.site}>
              {item.site}
            </Text>

            <Text style={styles.client}>
              {item.client}
            </Text>

            <Text style={styles.date}>
              {item.date}
            </Text>
          </View>

          <View
            style={[
              styles.badge,
              {
                backgroundColor:
                  item.priority === "High"
                    ? "#B85450"
                    : "#C58B39",
              },
            ]}
          >
            <Text style={styles.badgeText}>
              {item.priority}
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
    backgroundColor: "#F7F5F2",
    paddingHorizontal: 18,
    paddingTop: 55,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  greeting: {
    fontSize: 15,
    color: "#777777",
  },

  username: {
    fontSize: 30,
    fontWeight: "700",
    color: "#2D2D2D",
    marginTop: 2,
  },

  profile: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#6F4E37",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E8DED5",
    marginBottom: 18,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
    color: "#2D2D2D",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  info: {
    marginLeft: 12,
    fontSize: 15,
    color: "#444",
  },

  countCard: {
    backgroundColor: "#6F4E37",
    borderRadius: 20,
    paddingVertical: 24,
    alignItems: "center",
    marginBottom: 25,
  },

  count: {
    color: "#fff",
    fontSize: 40,
    fontWeight: "700",
  },

  countLabel: {
    color: "#F7F5F2",
    marginTop: 5,
    fontSize: 16,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#2D2D2D",
    marginBottom: 15,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  actionCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8DED5",
    alignItems: "center",
    paddingVertical: 22,
    marginBottom: 14,
  },

  actionText: {
    marginTop: 12,
    fontSize: 15,
    fontWeight: "600",
    color: "#2D2D2D",
  },

  surveyCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8DED5",
    padding: 16,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
  },

  site: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2D2D2D",
  },

  client: {
    marginTop: 4,
    color: "#777",
  },

  date: {
    marginTop: 6,
    color: "#999",
    fontSize: 13,
  },

  badge: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },

  badgeText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
  },
});