import React from "react";
import { View, Text  , StyleSheet} from "react-native";

export default function ProfileScreen() {
  return (
    <View   style= {styles.container} >
      <Text> this is my profile screen </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  }
});
