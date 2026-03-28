import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  FlatList,
  Dimensions,
} from "react-native";

const { width, height } = Dimensions.get("window");

export default function ShopModal({
  visible,
  onClose,
  score,
  skins,
  onBuySkin,
  upgradePrice,
  onBuyUpgrade,
}) {
  const renderSkinItem = ({ item }) => (
    <View style={styles.skinItem}>
      {/* ИНТРИГА: Вместо картинки скина показываем иконку-заполнитель */}

      <View style={styles.skinInfo}>
        <Text style={styles.skinName}>{item.name}</Text>
        <Text style={styles.skinPrice}>{item.price.toLocaleString()} CP</Text>
      </View>

      <TouchableOpacity
        style={[styles.buyBtn, score < item.price && styles.btnDisabled]}
        onPress={() => onBuySkin(item)}
        disabled={score < item.price}
      >
        <Text style={styles.buyBtnText}>КУПИТЬ</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.modalOverlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>МАГАЗИН</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* КАРТОЧКА АПГРЕЙДА ТАПА */}
          <View style={styles.upgradeCard}>
            <View>
              <Text style={styles.upgradeTitle}>СИЛА ТАПА x2</Text>
              <Text style={styles.upgradeSub}>
                {upgradePrice.toLocaleString()} CP
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.upBtn, score < upgradePrice && styles.btnDisabled]}
              onPress={onBuyUpgrade}
              disabled={score < upgradePrice}
            >
              <Text style={styles.upBtnText}>УЛУЧШИТЬ</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>СЕКРЕТНЫЕ СКИНЫ</Text>

          {skins.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>ВСЁ КУПЛЕНО! 🔥</Text>
              <Text style={styles.emptySubText}>Загляни в гардероб</Text>
            </View>
          ) : (
            <FlatList
              data={skins}
              renderItem={renderSkinItem}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 40 }}
            />
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  container: {
    backgroundColor: "#FFF",
    height: height * 0.8,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    padding: 25,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  title: {
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: 1,
  },
  closeBtn: {
    padding: 10,
  },
  closeText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#CCC",
  },
  upgradeCard: {
    backgroundColor: "#000",
    borderRadius: 25,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  upgradeTitle: {
    color: "#FFF",
    fontWeight: "900",
    fontSize: 16,
  },
  upgradeSub: {
    color: "#AAA",
    fontSize: 12,
    marginTop: 2,
  },
  upBtn: {
    backgroundColor: "#FFF",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 12,
  },
  upBtnText: {
    fontWeight: "900",
    fontSize: 12,
    color: "#000",
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "900",
    color: "#DDD",
    marginBottom: 15,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  skinItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  placeholderBg: {
    width: 60,
    height: 60,
    backgroundColor: "#F9F9F9",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEE",
    borderStyle: "dashed",
  },
  placeholderIcon: {
    fontSize: 28,
  },
  skinInfo: {
    flex: 1,
    marginLeft: 15,
  },
  skinName: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#333",
  },
  skinPrice: {
    color: "#AAA",
    fontSize: 13,
    marginTop: 2,
  },
  buyBtn: {
    borderWidth: 2,
    borderColor: "#000",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 12,
  },
  buyBtnText: {
    fontWeight: "900",
    fontSize: 12,
    color: "#000",
  },
  btnDisabled: {
    opacity: 0.2,
    borderColor: "#CCC",
  },
  emptyBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 100,
  },
  emptyText: {
    fontWeight: "900",
    color: "#EEE",
    fontSize: 24,
  },
  emptySubText: {
    color: "#F0F0F0",
    fontSize: 14,
    marginTop: 5,
    fontWeight: "600",
  },
});
