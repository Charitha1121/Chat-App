import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ChatBubble({ message, username }) {
  const isMe = message.senderId === username;
  return (
    <View style={[styles.bubble, isMe ? styles.me : styles.other]}>
      <Text>{message.text}</Text>
      {isMe && (
        <Text style={{ fontSize: 12, alignSelf: "flex-end", color: message.read ? "blue" : "gray" }}>
          ✔✔
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: { marginVertical: 4, padding: 10, borderRadius: 16, maxWidth: "70%" },
  me: { backgroundColor: "#4f93ff", color: "white", alignSelf: "flex-end" },
  other: { backgroundColor: "#e5e5ea", color: "black", alignSelf: "flex-start" },
});
