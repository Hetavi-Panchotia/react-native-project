import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SettingsScreen() {
  function showAlert(title) {
    Alert.alert(title, `${title} option selected.`);
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Settings</Text>

      <Text style={styles.subtitle}>
        Manage your application preferences.
      </Text>

      {/* General */}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          General
        </Text>

        <SettingItem
          icon="information-circle-outline"
          title="About App"
          onPress={() => showAlert("About App")}
        />

        <SettingItem
          icon="help-circle-outline"
          title="Help & Support"
          onPress={() => showAlert("Help & Support")}
        />

        <SettingItem
          icon="shield-checkmark-outline"
          title="Privacy Policy"
          onPress={() => showAlert("Privacy Policy")}
        />
      </View>

      {/* App */}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Application
        </Text>

        <SettingItem
          icon="phone-portrait-outline"
          title="Version"
          value="1.0.0"
        />

        <SettingItem
          icon="code-slash-outline"
          title="Developer"
          value="React Native Project"
        />
      </View>

      {/* Logout */}

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() =>
          Alert.alert(
            "Logout",
            "Logout clicked."
          )
        }
      >
        <Ionicons
          name="log-out-outline"
          size={22}
          color="#fff"
        />

        <Text style={styles.logoutText}>
          Logout
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function SettingItem({
  icon,
  title,
  value,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={styles.item}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.left}>
        <Ionicons
          name={icon}
          size={22}
          color="#6F4E37"
        />

        <Text style={styles.itemTitle}>
          {title}
        </Text>
      </View>

      {value ? (
        <Text style={styles.value}>
          {value}
        </Text>
      ) : (
        <Ionicons
          name="chevron-forward"
          size={20}
          color="#999"
        />
      )}
    </TouchableOpacity>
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

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2D2D2D",
    marginBottom: 18,
  },

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#EFE8E2",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  itemTitle: {
    marginLeft: 14,
    fontSize: 15,
    color: "#2D2D2D",
    fontWeight: "500",
  },

  value: {
    color: "#777",
    fontSize: 14,
  },

  logoutButton: {
    height: 54,
    backgroundColor: "#6F4E37",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginTop: 10,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
    marginLeft: 10,
  },
});