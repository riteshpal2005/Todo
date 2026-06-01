import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type AuthStackParamList = {
    Login: undefined;
}

export type MainStackParamList = {
    Home: undefined;
    Profile: undefined;
}

export type RootStackParamList = {
    Auth: undefined;
    Main: undefined;
    TodoDetail: { todoId: string };
    About: undefined;
}

export type TodoDetailScreenProps = NativeStackScreenProps<RootStackParamList, 'TodoDetail'>;