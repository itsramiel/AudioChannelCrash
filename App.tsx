import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import * as RNAudioApi from "react-native-audio-api";
import { StyleSheet, View } from "react-native";

export default function App() {
  const [audioContext] = useState(new RNAudioApi.AudioContext());

  useEffect(() => {
    fetch(
      "https://software-mansion.github.io/react-native-audio-api/audio/music/example-music-01.mp3",
    )
      .then((res) => res.arrayBuffer())
      .then((buffer) => audioContext.decodeAudioData(buffer))
      .then((audioBuffer) => {
        const channelData = audioBuffer.getChannelData(0);
        console.log(channelData.length);
      });
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
