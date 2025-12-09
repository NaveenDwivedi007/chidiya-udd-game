import { StyleSheet, View } from "react-native";

import { TimerContainer } from "@/components/ui/game-start";
import { ImageContainer } from "@/components/ui/imageContainer";
import { TouchPad } from "@/components/ui/touch-pad";
import { ALL_IMAGE_ARRAY, TUddImage } from "@/constants/udd";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { TFinalScore } from "./gameOverScreen";

const imageIds = ALL_IMAGE_ARRAY.map((arr) => arr.id);
export default function StartScreen() {
  const { player1, player2, player3, player4, gameTime } =
    useLocalSearchParams<{
      player1: string;
      player2: string;
      player3: string;
      player4: string;
      gameTime: string;
    }>();
  const [gameTimeInSec, setGameTimeInSec] = useState<number>(+gameTime);
  const [player1Score, setPlayer1Score] = useState<number>(0);
  const [player2Score, setPlayer2Score] = useState<number>(0);
  const [player3Score, setPlayer3Score] = useState<number>(0);
  const [player4Score, setPlayer4Score] = useState<number>(0);
  const [id, setId] = useState<TUddImage["id"] | null>(null);
  const [isGameStart, setIsGameStart] = useState<boolean>(false);
  const getRandomNumberId = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * imageIds.length);
    return imageIds[randomIndex];
  }, []);
  const scoreManager = useCallback(() => {
    router.replace({
      pathname: "/gameOverScreen",
      params: {
        player1: player1,
        player1Score: player1Score.toString(),
        player2: player2,
        player2Score: player2Score.toString(),
        player3: player3,
        player3Score: player3Score.toString(),
        player4: player4,
        player4Score: player4Score.toString(),
        gameTime: gameTime,
      } satisfies TFinalScore,
    });
  }, [player1Score, player2Score, player3Score, player4Score]); //todo score dep goes here
  const [isGameOver, setIsGameOver] = useState(false);
  useEffect(() => {
    setTimeout(() => {
      setIsGameOver(true);
    }, (gameTimeInSec + 5) * 1000);
  }, [gameTimeInSec]);
  useEffect(() => {
    if (!isGameOver) return;
    scoreManager();
  }, [isGameOver, player1Score, player2Score, player3Score, player4Score]);
  useEffect(() => {
    let timer: number;
    if (!isGameStart)
      return () => {
        clearInterval(timer);
      };
    timer = setInterval(() => {
      setId((selectedId) => {
        let id = getRandomNumberId();
        while (selectedId == id) {
          id = getRandomNumberId();
        }
        return id;
      });
    }, 1500);
    return () => {
      clearInterval(timer);
    };
  }, [isGameStart]);
  const startGame = () => {
    setIsGameStart(() => true);
  };
  const RenderImg = useCallback(() => {
    const imageObj = ALL_IMAGE_ARRAY.find((img) => img.id == id);
    if (!imageObj)
      return (
        <TimerContainer
          containerStyle={[styles.imageContainer]}
          countDownStartFrom={5}
          onCountDownFinish={startGame}
        ></TimerContainer>
      );
    return (
      <ImageContainer
        containerStyle={[styles.imageContainer]}
        imageSource={imageObj.imageUrl}
        audioSource={imageObj.sound}
      ></ImageContainer>
    );
  }, [id]);

  const playerManager = useCallback(
    (playerSetter: React.Dispatch<React.SetStateAction<number>>) => {
      const imageObj = ALL_IMAGE_ARRAY.find((img) => img.id == id);
      if (imageObj?.canFly) {
        playerSetter((prev) => prev + 10);
      } else {
        playerSetter((prev) => prev - 5);
      }
    },
    [id]
  );
  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        <View style={styles.row}>
          <View style={styles.gridItem}>
            <TouchPad
              containerStyle={[styles.player1]}
              playerName={player1}
              onPressOut={() => {
                playerManager(setPlayer1Score);
              }}
            ></TouchPad>
          </View>
          <View style={styles.gridItem}>
            <TouchPad
              containerStyle={[styles.player2]}
              playerName={player2}
              onPressOut={() => {
                playerManager(setPlayer2Score);
              }}
            ></TouchPad>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.gridItem}>
            <TouchPad
              containerStyle={[styles.player3]}
              playerName={player3}
              onPressOut={() => {
                playerManager(setPlayer3Score);
              }}
            ></TouchPad>
          </View>
          <View style={styles.gridItem}>
            <TouchPad
              containerStyle={[styles.player4]}
              playerName={player4}
              onPressOut={() => {
                playerManager(setPlayer4Score);
              }}
            ></TouchPad>
          </View>
        </View>
      </View>
      <RenderImg></RenderImg>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    position: "relative",
  },
  imageContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [
      {
        translateX: "-50%",
      },
      {
        translateY: "-50%",
      },
    ],
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  row: {
    flexDirection: "row",
    flex: 1,
    gap: 10,
    marginBottom: 10,
    width: "100%",
  },
  gridItem: {
    width: "50%",
    height: "100%",
    backgroundColor: "#333",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },

  player1: {
    backgroundColor: "rgb(134 37 37)",
  },
  player2: {
    backgroundColor: "rgb(150 150 4)",
  },
  player3: {
    backgroundColor: "rgb(40 40 139)",
  },
  player4: {
    backgroundColor: "rgb(26 89 26)",
  },
});
