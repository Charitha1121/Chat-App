import React, { useEffect, useState } from "react";
import { View, FlatList, TouchableOpacity, Text, StyleSheet } from "react-native";
import { socket } from "../services/socket";

export default function UsersScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState(`User${Math.floor(Math.random() * 1000)}`);

  useEffect(() => {
    socket.auth = { username };
    socket.connect();

    socket.on("onlineUsers", (userList) => {
      setUsers(userList.filter(u => u !== username));
    });

    return () => {
      socket.off("onlineUsers");
      socket.disconnect();
    };
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.userItem}
            onPress={() => navigation.navigate("Chat", { userId: item, username })}
          >
            <Text>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  userItem: { padding: 16, borderBottomWidth: 1, borderColor: "#ccc" },
});
