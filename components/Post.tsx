import { View, Text, StyleSheet, Button } from "react-native";
import React, { useState } from "react";

type PostProps = {
  author: string;
  content: string;
};

export default function Post(props: PostProps) {
  const [likes, setLikes] = useState(0);

  const handleLike = () => {
    setLikes(likes + 1);
  };

  console.log("render:", likes);

  return (
    <View style={styles.container}>
      <Text style={styles.author}>{props.author}</Text>
      <Text>{props.content}</Text>
      <Button title={`Like (${likes})`} onPress={handleLike} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 8,
    backgroundColor: "#aaaaaa",
    alignItems: "center",
  },
  author: {
    fontWeight: "bold",
  },
});
