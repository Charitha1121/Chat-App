import React, { useEffect, useState, useRef } from "react";
import { View, TextInput, Button, FlatList, StyleSheet, Text } from "react-native";
import { socket } from "../services/socket";
import ChatBubble from "../components/ChatBubble";

export default function ChatScreen({ route }) {
  const { userId, username } = route.params;
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const flatListRef = useRef();

  useEffect(() => {
    socket.emit("join", username);

    socket.on("message:new", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on("typing:start", ({ senderId }) => {
      if (senderId === userId) setTyping(true);
    });

    socket.on("typing:stop", ({ senderId }) => {
      if (senderId === userId) setTyping(false);
    });

    return () => {
      socket.off("message:new");
      socket.off("typing:start");
      socket.off("typing:stop");
    };
  }, []);

  const sendMessage = () => {
    if (!text.trim()) return;
    const msg = { senderId: username, receiverId: userId, text, read: false };
    socket.emit("message:send", msg);
    setMessages((prev) => [...prev, msg]);
    setText("");
  };

  const handleTyping = (val) => {
    setText(val);
    socket.emit(val ? "typing:start" : "typing:stop", { senderId: username, receiverId: userId });
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <ChatBubble message={item} username={username} />}
        onContentSizeChange={() => flatListRef.current.scrollToEnd({ animated: true })}
      />
      {typing && <Text style={styles.typing}>{userId} is typing...</Text>}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={handleTyping}
          placeholder="Type a message..."
        />
        <Button title="Send" onPress={sendMessage} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 8 },
  inputContainer: { flexDirection: "row", alignItems: "center" },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 20, padding: 8, marginRight: 8 },
  typing: { fontStyle: "italic", color: "gray", marginBottom: 4 },
});
