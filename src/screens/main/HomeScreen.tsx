import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../context/ThemeContext';
import { RootStackParamList } from '../../navigation/types';
import { TodoCard } from '../../components/todo/TodoCard';


type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const HomeScreen = () => {

    const { colors } = useTheme();
    const navigation = useNavigation<NavigationProp>();

    const handleAddTodo = () => {}

    const [newTodoName, setNewTodoName] = useState('');

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <Text style={[styles.header, { color: colors.text }]}>My Todo List</Text>
            <View style={[styles.inputContainer]}>
                <TextInput
                    style={[styles.input, { backgroundColor: colors.surface, color: colors.text }]}
                    placeholder='Create a new todo...'
                    placeholderTextColor='gray'
                    value={newTodoName}
                    onChangeText={setNewTodoName}
                />
                <TouchableOpacity
                    style={[styles.addButton, { backgroundColor: colors.primary }]}
                    onPress={handleAddTodo}
                >
                    <Text style={[styles.addButtonText]}>Add</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, paddingHorizontal: 16, paddingTop: 60 },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
    inputContainer: { flexDirection: 'row', marginBottom: 20 },
    input: { flex: 1, height: 50, borderRadius: 8, paddingHorizontal: 16, marginRight: 12 },
    addButton: { justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20, borderRadius: 8, height: 50 },
    addButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
    listContent: { paddingBottom: 100 },
    emptyText: { textAlign: 'center', marginTop: 40, opacity: 0.5 },
    marginTop: { marginTop: 40, opacity: 0.5 }
});