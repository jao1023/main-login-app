import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

type CustomInputProps = {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    secureTextEntry?: boolean;
};

// Componentização: criamos um input reutilizável para evitar repetir layout e estilo.
// As informações que mudam (label, valor, placeholder, etc.) chegam via props.

function CustomInput({ label, value, onChangeText, placeholder, secureTextEntry }: CustomInputProps): React.JSX.Element {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor="#647488"
                secureTextEntry={secureTextEntry}
                autoCapitalize="none"
            />
        </View>
    )}


const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: 12,
    },
    label: {
        color: '#FFF',
        marginBottom: 6,
        fontSize: 14,
        fontWeight: '600'
    },
    input: {
        padding: 12,
        backgroundColor: '#1E293B',
        borderRadius: 6,
        marginBottom: 16,
        color: '#FFF',
        fontSize: 16,
    }
})

export default CustomInput;