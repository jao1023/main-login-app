import React from "react";
import {Pressable, StyleSheet, Text, View} from "react-native";

type HomeProps = {
  nome: string;
  onLogout: () => void;
};

function Home ({nome, onLogout}: HomeProps): React.JSX.Element {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Home</Text>
            <Text style={styles.bemVindo}>Bem vindo, {nome}!</Text>

            <Pressable style={styles.botao} onPress={onLogout}>
                <Text style={styles.textBotao}>Sair</Text>
            </Pressable>
        </View>
    )
}
    const styles = StyleSheet.create({
        container: {
        flex:1,
            backgroundColor:'#0f172a',
            justifyContent:'center',
            paddingHorizontal:24,
        },
        titulo: {
            color:'#F8FAFC',
            fontSize:30,
            fontWeight: '700',
            marginBottom:4,
            textAlign:'center',
        }, 
        bemVindo: {
            color:'#94A3B8',
            fontSize:15,
            marginBottom:24,
            textAlign:'center',
        },
        botao: {
             marginTop:8,
            backgroundColor:'#6366F1',
            paddingVertical: 14,
            borderRadius:6,
            alignItems:'center',
        },
        textBotao: {
            color:'#FFF',
        }
            
    }
);
export default Home;