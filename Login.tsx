import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import CustomInput from "./CustomInput";

type LoginProps = {
    onLogin: (email: string, senha: string) => boolean;
    onIrParaCadastro: () => void;
}

function Login ({ onLogin, onIrParaCadastro }: LoginProps): React.JSX.Element {
    //useState para armazenar email, senha e mensagem de erro
    const [email, setEmail] = React.useState('');
    const [senha, setSenha] = React.useState('');
    const [erro, setErro] = React.useState('');

    
    const handleEntrar = () => {
        setErro('');    
    

    //Validar campos
    if(!email.trim() || !senha.trim()) {
        setErro('Preencha todos os campos');
        return;
    }

    const entrou = onLogin(email.trim(), senha)

    //Fluxo de autenticação
    if(!entrou){
        setErro('Email ou senha inválidos');
    }
}
    return(
        <View style={styles.container}>
            <Text style={styles.titulo}>Login</Text>
            <Text style={styles.subTitulo}>Entre para acessar sua conta</Text>

            <CustomInput 
                label="Email"
                value={email}
                onChangeText={setEmail}
                placeholder="Digite seu email"
            />
              <CustomInput 
                label="Senha"
                value={senha}
                onChangeText={setSenha}
                placeholder="Digite sua senha"
            />
            {erro ? <Text style={styles.erro}>{erro}</Text> : null}

            <Pressable style={styles.botao} onPress={handleEntrar}>
                <Text style={styles.texto}>Entrar</Text>
            </Pressable>

            <Pressable onPress={onIrParaCadastro}>
                <Text style={styles.link}>Não tem uma conta? <Text style={styles.linkText}> Cadastre-se</Text></Text>
            </Pressable>
        </View>
    );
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
    subTitulo: {
        color: '#94A3B8',
        fontSize:15,
        marginBottom:24,
        textAlign:'center',
    },
    erro: {
        color: '#EF4444',
        fontSize:14,
        marginBottom:10,
        textAlign:'center',
        fontWeight:'500',
    },
    botao: {
        marginTop:8,
        backgroundColor:'#6366F1',
        paddingVertical: 14,
        borderRadius:6,
        alignItems:'center',
    },
    texto: {
        color:'#FFF',
        fontWeight: '700',
        fontSize:16,
    },
    link: {
        marginTop:16,
        textAlign:'center',
        color:'#FFF',
        fontWeight: '600'
    },
    linkText: {
        color: '#6366F1',
    }
});

export default Login;