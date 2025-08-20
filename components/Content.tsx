import { View, Text } from "react-native";
import React from "react";
import Post from "./Post";

export default function Content() {
  return (
    <View>
      <Post author="@fulano" content="Post 1" />
      <Post author="@ciclano" content="Post 2" />
      <Post author="@beltrano" content="Post 3" />
      <Post author="@acricocrildo" content="Post 4" />
    </View>
  );
}
