import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  Dimensions,
  FlatList,
  Image,
} from "react-native";

const { width, height } = Dimensions.get("window");
const CARD_WIDTH = width * 0.75; // Ширина карточки
const SPACING = 15; // Отступ между карточками

export default function SettingsModal({
  visible,
  onClose,
  skins,
  activeSkinId,
  onSelectSkin,
}) {
  const renderSkinCard = ({ item }) => {
    const isActive = activeSkinId === item.id;

    return (
      <View style={[styles.cardWrapper, { width: CARD_WIDTH }]}>
        <TouchableOpacity
          style={[styles.skinCard, isActive && styles.cardActive]}
          onPress={() => onSelectSkin(item.id)}
          activeOpacity={0.8}
        >
          {/* Превью скина */}
          <View style={styles.imageContainer}>
            <Image source={item.image} style={styles.skinPreview} />
          </View>

          {/* Название скина */}
          <Text style={[styles.skinName, isActive && styles.textWhite]}>
            {item.name}
          </Text>

          {/* Индикатор статуса */}
          <View style={isActive ? styles.badgeActive : styles.badgeNormal}>
            <Text style={isActive ? styles.btActive : styles.btNormal}>
              {isActive ? "НАДЕТО" : "ВЫБРАТЬ"}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.modalOverlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>ГАРДЕРОБ</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={skins} // Сюда придут только отфильтрованные скины
            renderItem={renderSkinCard}
            keyExtractor={(item) => item.id}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            snapToAlignment="center"
            snapToInterval={CARD_WIDTH + SPACING}
            decelerationRate="fast"
            scrollEnabled={skins.length > 1} // Скролл только если скинов > 1
            contentContainerStyle={{
              paddingHorizontal: (width - CARD_WIDTH) / 2, // Центрирование
            }}
          />

          <Text style={styles.hint}>
            {skins.length > 1
              ? "← ЛИСТАЙ КАРТОЧКИ →"
              : "КУПИ БОЛЬШЕ СКИНОВ В МАГАЗИНЕ"}
          </Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.92)",
    justifyContent: "center",
  },
  container: {
    height: height * 0.7,
    justifyContent: "center",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 40,
    marginBottom: 30,
  },
  title: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: 2,
  },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#222",
    justifyContent: "center",
    alignItems: "center",
  },
  closeText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 18,
  },

  cardWrapper: {
    marginRight: SPACING,
    alignItems: "center",
  },
  skinCard: {
    backgroundColor: "#FFF",
    borderRadius: 35,
    padding: 20,
    height: height * 0.5,
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  cardActive: {
    backgroundColor: "#111",
    borderWidth: 2,
    borderColor: "#FFF",
  },

  imageContainer: {
    width: "100%",
    height: "70%",
    borderRadius: 25,
    overflow: "hidden",
    backgroundColor: "#F5F5F5",
  },
  skinPreview: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  skinName: {
    fontSize: 22,
    fontWeight: "900",
    marginTop: 10,
    textAlign: "center",
  },
  textWhite: {
    color: "#FFF",
  },

  badgeActive: {
    backgroundColor: "#FFF",
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 15,
  },
  btActive: {
    color: "#000",
    fontWeight: "900",
    fontSize: 14,
  },
  badgeNormal: {
    borderWidth: 2,
    borderColor: "#EEEEEE",
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 15,
  },
  btNormal: {
    color: "#999",
    fontWeight: "bold",
    fontSize: 14,
  },

  hint: {
    color: "#444",
    textAlign: "center",
    marginTop: 40,
    fontWeight: "bold",
    fontSize: 12,
    letterSpacing: 1,
  },
});
