import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Profile</Text>

      <Text style={styles.subtitle}>
        Student Information
      </Text>

      {/* Profile Card */}

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Image
            source={require('@/assets/images/cat 2.jpg')}
            style={{ width: 80, height: 80, borderRadius: 40 }}
          />
        </View>

        <Text style={styles.name}>
          Hetavi Panchotia
        </Text>

        <Text style={styles.course}>
          B.Tech Computer Science
        </Text>
      </View>

      {/* Details */}

      <View style={styles.card}>
        <InfoRow
          icon="card-outline"
          label="Enrollment"
          value="SUK20206954"
        />

        <InfoRow
          icon="school-outline"
          label="University"
          value="Swaminarayan University"
        />

        <InfoRow
          icon="mail-outline"
          label="Email"
          value="hetavipanchotia@gmail.com"
        />

        <InfoRow
          icon="call-outline"
          label="Phone"
          value="+91 9227151847"
        />
      </View>

      {/* Statistics */}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Survey Statistics
        </Text>

        <View style={styles.statsRow}>
          <StatCard
            number="4"
            label="Today's"
          />

          <StatCard
            number="18"
            label="Completed"
          />

          <StatCard
            number="3"
            label="Pending"
          />
        </View>
      </View>

      {/* About */}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          About
        </Text>

        <Text style={styles.aboutText}>
          Smart Field Survey & Inspection App
          developed using React Native and Expo
          APIs as part of the Mobile Application
          Development Mini Project.
        </Text>
      </View>
    </ScrollView>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <View style={styles.infoRow}>
      <Ionicons
        name={icon}
        size={22}
        color="#6F4E37"
      />

      <View style={{ marginLeft: 15, flex: 1 }}>
        <Text style={styles.infoLabel}>
          {label}
        </Text>

        <Text style={styles.infoValue}>
          {value}
        </Text>
      </View>
    </View>
  );
}

function StatCard({ number, label }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statNumber}>
        {number}
      </Text>

      <Text style={styles.statLabel}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F2",
  },

  content: {
    paddingTop: 55,
    paddingHorizontal: 18,
    paddingBottom: 30,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#2D2D2D",
  },

  subtitle: {
    marginTop: 5,
    marginBottom: 25,
    fontSize: 15,
    color: "#777",
  },

  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8DED5",
    alignItems: "center",
    paddingVertical: 25,
    marginBottom: 18,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#6F4E37",
    justifyContent: "center",
    alignItems: "center",
  },

  name: {
    marginTop: 18,
    fontSize: 22,
    fontWeight: "700",
    color: "#2D2D2D",
  },

  course: {
    marginTop: 5,
    color: "#777",
    fontSize: 15,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8DED5",
    padding: 18,
    marginBottom: 18,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  infoLabel: {
    color: "#777",
    fontSize: 13,
  },

  infoValue: {
    marginTop: 3,
    fontSize: 15,
    color: "#2D2D2D",
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2D2D2D",
    marginBottom: 18,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  statCard: {
    width: "31%",
    backgroundColor: "#F3EEE9",
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: "center",
  },

  statNumber: {
    fontSize: 24,
    fontWeight: "700",
    color: "#6F4E37",
  },

  statLabel: {
    marginTop: 6,
    color: "#777",
    fontSize: 13,
  },

  aboutText: {
    color: "#555",
    lineHeight: 24,
    fontSize: 15,
  },
});