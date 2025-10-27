import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function UserListItem({ user, onPress }) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text>{user}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, borderBottomWidth: 1, borderColor: "#ccc" },
});
