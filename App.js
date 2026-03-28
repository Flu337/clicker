import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  Alert,
  ActivityIndicator,
  Modal,
  Linking,
  Dimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons } from "@expo/vector-icons";

// Твои компоненты и данные
import { SKINS_DATA } from "./src/data/skins";
import FloatingText from "./components/FloatingText";
import ShopModal from "./components/ShopModal";
import SettingsModal from "./components/SettingsModal";

export default function App() {
  // --- СОСТОЯНИЯ ---
  const [score, setScore] = useState(0);
  const [activeSkinId, setActiveSkinId] = useState("original");
  const [boughtSkins, setBoughtSkins] = useState(["original"]);
  const [tapValue, setTapValue] = useState(1);
  const [upgradePrice, setUpgradePrice] = useState(100);

  const [clicks, setClicks] = useState([]);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isContactsOpen, setIsContactsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // ЗАМЕНИ НА СВОЙ НИК
  const TELEGRAM_USERNAME = "твой_ник";

  const currentSkin =
    SKINS_DATA.find((s) => s.id === activeSkinId) || SKINS_DATA[0];

  // --- ЗАГРУЗКА И СОХРАНЕНИЕ ---
  useEffect(() => {
    const loadProgress = async () => {
      try {
        const savedJSON = await AsyncStorage.getItem("@chima_progess");
        if (savedJSON !== null) {
          const data = JSON.parse(savedJSON);
          setScore(data.score || 0);
          setActiveSkinId(data.activeSkinId || "original");
          setBoughtSkins(data.boughtSkins || ["original"]);
          setTapValue(data.tapValue || 1);
          setUpgradePrice(data.upgradePrice || 100);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoaded(true);
      }
    };
    loadProgress();
  }, []);

  useEffect(() => {
    if (isLoaded) {
      const saveProgress = async () => {
        try {
          const data = JSON.stringify({
            score,
            activeSkinId,
            boughtSkins,
            tapValue,
            upgradePrice,
          });
          await AsyncStorage.setItem("@chima_progess", data);
        } catch (e) {
          console.error(e);
        }
      };
      saveProgress();
    }
  }, [score, activeSkinId, boughtSkins, tapValue, upgradePrice]);

  // --- ФУНКЦИИ ---
  const handleTap = (event) => {
    setScore((prev) => prev + tapValue);
    const { pageX, pageY } = event.nativeEvent;
    const id = Date.now();
    setClicks((prev) => [...prev, { id, x: pageX, y: pageY }]);
    setTimeout(() => setClicks((prev) => prev.filter((c) => c.id !== id)), 800);
  };

  const openTelegram = async () => {
    const url = `https://t.me/${TELEGRAM_USERNAME}`;
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert("Ошибка", "Telegram не найден");
    }
  };

  const buyUpgrade = () => {
    if (score >= upgradePrice) {
      setScore((prev) => prev - upgradePrice);
      setTapValue((prev) => prev * 2);
      setUpgradePrice((prev) => prev * 3);
    } else {
      Alert.alert("Мало CP!", "Нужно больше кликов.");
    }
  };

  const buySkin = (skin) => {
    if (score >= skin.price && !boughtSkins.includes(skin.id)) {
      setScore((prev) => prev - skin.price);
      setBoughtSkins((prev) => [...prev, skin.id]);
    }
  };

  if (!isLoaded) {
    return (
      <View style={[styles.container, { justifyContent: "center" }]}>
        <ActivityIndicator size="large" color="#ffffff" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => setIsContactsOpen(true)}
        >
          <MaterialCommunityIcons
            name="account-box-outline"
            size={32}
            color={currentSkin.color}
          />
        </TouchableOpacity>

        <View style={styles.scoreContainer}>
          <Text
            style={[styles.scoreText, { color: currentSkin.color }]}
            numberOfLines={1}
            adjustsFontSizeToFit={true}
            minimumFontScale={0.5}
          >
            {score.toLocaleString()} {currentSkin.scoreName}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => setIsSettingsOpen(true)}
        >
          <MaterialCommunityIcons
            name="wardrobe-outline"
            size={35}
            color={currentSkin.color}
          />
        </TouchableOpacity>
      </View>

      {/* CLICK AREA */}
      <View style={styles.mainArea}>
        <TouchableOpacity
          activeOpacity={1}
          onPressIn={handleTap}
          style={[styles.chimaWrapper, { borderColor: currentSkin.color }]}
        >
          <Image source={currentSkin.image} style={styles.chimaImage} />
        </TouchableOpacity>
        <Text style={styles.subText}>Сила тапа: x{tapValue}</Text>
      </View>

      {/* FOOTER */}
      <TouchableOpacity
        style={styles.shopButton}
        onPress={() => setIsShopOpen(true)}
      >
        <Text style={styles.shopButtonText}>МАГАЗИН</Text>
      </TouchableOpacity>

      {/* MODALS */}
      <ShopModal
        visible={isShopOpen}
        onClose={() => setIsShopOpen(false)}
        score={score}
        skins={SKINS_DATA.filter((s) => !boughtSkins.includes(s.id))}
        boughtSkins={boughtSkins}
        onBuySkin={buySkin}
        upgradePrice={upgradePrice}
        onBuyUpgrade={buyUpgrade}
      />

      <SettingsModal
        visible={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        skins={SKINS_DATA.filter((s) => boughtSkins.includes(s.id))}
        activeSkinId={activeSkinId}
        onSelectSkin={(id) => {
          setActiveSkinId(id);
          setIsSettingsOpen(false);
        }}
      />

      <Modal visible={isContactsOpen} animationType="fade" transparent={true}>
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsContactsOpen(false)}
        >
          <View style={styles.contactsContainer}>
            <Text style={styles.contactsTitle}>СВЯЗЬ</Text>
            <TouchableOpacity style={styles.tgButton} onPress={openTelegram}>
              <MaterialCommunityIcons name="telegram" size={28} color="#FFF" />
              <Text style={styles.tgButtonText}>TELEGRAM</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsContactsOpen(false)}>
              <Text style={styles.closeText}>ЗАКРЫТЬ</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {clicks.map((click) => (
        <FloatingText key={click.id} x={click.x} y={click.y} value={tapValue} />
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    height: 80,
  },
  scoreContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  scoreText: {
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: -1,
    textAlign: "center",
    width: "100%",
  },
  iconBtn: { padding: 5, width: 50, alignItems: "center" },
  mainArea: { flex: 1, justifyContent: "center", alignItems: "center" },
  chimaWrapper: {
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 6,
    overflow: "hidden",
    backgroundColor: "#F0F0F0",
  },
  chimaImage: { width: "100%", height: "100%", resizeMode: "cover" },
  subText: {
    marginTop: 20,
    fontSize: 14,
    color: "#AAA",
    fontWeight: "700",
    textTransform: "uppercase",
  },
  shopButton: {
    backgroundColor: "#b6b6b6",
    marginHorizontal: 30,
    marginBottom: 40,
    paddingVertical: 20,
    alignItems: "center",
    borderRadius: 18,
  },
  shopButtonText: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.85)",
    justifyContent: "center",
    alignItems: "center",
  },
  contactsContainer: {
    backgroundColor: "#FFF",
    borderRadius: 25,
    padding: 30,
    width: "80%",
    alignItems: "center",
  },
  contactsTitle: {
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 20,
    color: "#000",
  },
  tgButton: {
    flexDirection: "row",
    backgroundColor: "#0088CC",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: "center",
    width: "100%",
    justifyContent: "center",
    marginBottom: 15,
  },
  tgButtonText: { color: "#FFF", fontWeight: "bold", marginLeft: 10 },
  closeText: { color: "#AAA", fontWeight: "bold", fontSize: 12 },
});
