import Reacr, {  memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Touchable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { Todo } from '../../utils/storageHelpers';

interface TodoCardProps {
    todo: Todo,
    onToggle: (id: string) => void;
    onPress: (id: string) => void;
}

export const TodoCard: React.FC<TodoCardProps> = memo(({ todo, onToggle, onPress }) => {
    const { colors } = useTheme();

    return (
        <TouchableOpacity
                activeOpacity={0.7}
                style={[styles.card, { backgroundColor: colors.surface }]}
                onPress={() => onPress(todo.id)}
            >
                <View style={styles.content}>
                    <Text style={[styles.title, { color: colors.text }]}>
                        {todo.name}

                    </Text>
                </View>
                <TouchableOpacity 
                    activeOpacity={0.4}
                    style={styles.checkboxContainer}
                    onPress={() => onToggle(todo.id)}

                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} 
                >
                    {todo.completed? (
                        <Ionicons name="checkmark-circle" size={28} color={colors.primary} />
                    ) : (
                        <Ionicons name="ellipse-outline" size={28} color="gray" />
                    )}
                </TouchableOpacity>
            </TouchableOpacity>
    );
});

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        marginVertical: 6,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    content: {
        flex: 1, 
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 4,
    },
    checkboxContainer: {
        paddingLeft: 12,
    }
});
