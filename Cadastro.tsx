import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Usuario } from "./App";
import CustomInput from "./CustomInput";

type CadastroProps = {
    onCadastro: (novoUsuario: Usuario) => void;
    onVoltarParaLogin: () => void;
};

function Cadastro({
    onCadastro,
    onVoltarParaLogin,
}: CadastroProps): React.JSX.Element {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    // Mensagens de feedback visual para o usuário
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');

    const validarFormulario = (): boolean => {
        if(!nome.trim() || !email.trim() || !senha.trim()) {
            setErro('Preencha todos os campos');
            return false;
        }

        if(!email.includes('@')){
            setErro('Email deve conter @');
            return false;
        }
        if(senha.length < 6){
            setErro('A senha deve conter pelo menos 6 caracteres');
            return false;
        }
        return true;
};

    const handleCadastrar = () => {
        setErro('');
        setSucesso('');
    
        if(!validarFormulario()){
            return;
        }
        onCadastro({ nome: nome.trim(), email: email.trim(), senha }); //Senha sem trim pq não pode ter espaços
        setSucesso('Cadastro realizado com sucesso! Você pode fazer login agora.');

        // Pequeno ataso para mostrar a mensagem de sucesso antes de voltar para o login
        setTimeout(() => {
            onVoltarParaLogin();
        }, 900);
    };
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Cadastro</Text>
            <Text style={styles.subTitulo}>Crie sua conta para acessar o app</Text>

            <CustomInput
                label="Nome"
                value={nome}
                onChangeText={setNome}
                placeholder="Digite seu nome"
            />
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
                secureTextEntry
            />
            {erro ? <Text style={styles.erro}>{erro}</Text> : null}
            {sucesso ? <Text style={styles.sucesso}>{sucesso}</Text> : null}

            <Pressable style={styles.botao} onPress={handleCadastrar}>
                <Text style={styles.textoBotao}>Cadastrar</Text>
            </Pressable>

            <Pressable onPress={onVoltarParaLogin}>
                <Text style={styles.link}>Já tem uma conta? <Text style={styles.linkText}> Voltar para login</Text></Text>
            </Pressable>
        </View>


    );
}

const styles = StyleSheet.create({ 
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
        padding: 24,
        justifyContent: 'center',
    },
    titulo: {
        color: '#F8FAFC',
        fontSize: 30,
        fontWeight: '700',
        margin: 4,
        textAlign: 'center',
    },
    subTitulo: {
        color: '#94A3B8',
        marginBottom: 24,
        textAlign: 'center',
        fontSize: 15
    },
    erro: {
        color: '#EF4444',
        marginBottom: 10,
        textAlign: 'center',
        fontWeight: '600',
    },
    sucesso:{
        color: '#22C55E',
        marginBottom: 10,
        textAlign: 'center',
        fontWeight: '600',
    },
    botao: {
        marginTop:8,
        backgroundColor:'#6366F1',
        paddingVertical: 14,
        borderRadius:6,
        alignItems:'center',
    },
    textoBotao: {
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
export default Cadastro;