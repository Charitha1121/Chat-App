import React, { useEffect, useState } from "react";
import { SafeAreaView, TextInput, Button, FlatList, Text, View } from "react-native";
import io from "socket.io-client";

// 👇 Use your PC IPv4 address
const SOCKET_URL = "http://10.15.124.7:5000";

export default function App() {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const newSocket = io(SOCKET_URL, { transports: ["websocket"] });
    setSocket(newSocket);

    // ✅ Log connection
    newSocket.on("connect", () => {
      console.log("✅ Connected to server:", newSocket.id);
    });

    // ✅ Listen for all messages
    newSocket.on("messages", (msgs) => {
      setMessages(msgs);
    });

    // ✅ Listen for new message
    newSocket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => newSocket.disconnect();
  }, []);

  const sendMessage = () => {
    if (socket && input.trim()) {
      socket.emit("sendMessage", input);
      setInput("");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item._id || Math.random().toString()}
        renderItem={({ item }) => (
          <View style={{ padding: 10, marginVertical: 5, backgroundColor: "#eee", borderRadius: 5 }}>
            <Text>{item.text}</Text>
          </View>
        )}
      />
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "gray",
          padding: 10,
          marginVertical: 10,
          borderRadius: 5,
        }}
        placeholder="Type a message..."
        value={input}
        onChangeText={setInput}
      />
      <Button title="Send" onPress={sendMessage} />
    </SafeAreaView>
  );
}
