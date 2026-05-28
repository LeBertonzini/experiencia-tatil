import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

//importantação moderna: ReanimatedSwipeable é mais performático que Swipeable
import ReanimatedSwipeble  from "react-native-gesture-handler/ReanimatedSwipeable";
import { Ionicons } from "@expo/vector-icons";

interface Props {
    titulo: string;
    onDelete: () => void;
}

export default function TarefaItem({ titulo, onDelete }: Props) {
    const renderRightActions = () => {
        return (
            <TouchableOpacity
            style={styles.deleteButton}
            onPress={onDelete}>
                <Ionicons name="trash-outline" size={24} color="white" />
                <Text style={styles.deleteText}>Excluir</Text>
            </TouchableOpacity>
        );
    };

    return (
        <ReanimatedSwipeble renderRightActions={renderRightActions}
        friction={2} enableTrackpadTwoFingerGesture>
            <View
            style={styles.Container}>
            <Text style={styles.itemText}>{titulo}</Text>
            <Ionicons name= "reorder-two-outline" size={20} color="#ccc" />
            </View>
        </ReanimatedSwipeble>
    );
    }

    const styles = StyleSheet.create({
        Container: {
            backgroundColor: 'white',
            padding: 20,
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderBottomWidth: 1,
            borderBottomColor: '#eee',
        },
        itemText: {
            fontSize: 16,
            color: '#333',
        },
        deleteButton: {
            backgroundColor: '#ff3b30',
            justifyContent: 'center',
            alignItems: 'center',
            width: 100,
            flexDirection: 'row',
        },
        deleteText: {
            color: 'white',
            fontWeight: 'bold',
            marginLeft: 5,
        }
    })
