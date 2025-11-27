import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Image, TextInput, Pressable} from 'react-native';
import React, { useEffect, useState } from 'react';
import { NavigationContainer, useNavigation} from '@react-navigation/native';
import styles from './style';

import { insertUsuario, openDatabase} from '../banco/config';

const Addusuario=()=> {
    const navigation = useNavigation<any>();
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");

    async function salvarUsuario() {
        try {
            const db = await openDatabase();
            await insertUsuario(db, nome, email);
            alert("Usuário cadastrado!");
            setNome("");
            setEmail("");
        } catch (e) {
            console.log("Erro ao inserir:", e);
        }
    }
    return(
        <View style={styles.fundo}>
                <View style={styles.navbar}>
                    <Image style={styles.imagemnav} source={require('../assets/op-logo.png')}/>
                </View>
                <View style={{alignItems: 'center', justifyContent: 'center', width: '80%', alignSelf: 'center', flex: 1}}>
                    <View style={{backgroundColor: '#fff', borderRadius: 10, padding: 20, width: '100%', alignItems:'center'}}>
                        <Text style={styles.tituloadd}>Adicionar usuario</Text>
                        <View style={{width: '100%'}}>
                            <Text style={styles.label}>Nome: </Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Digite o nome do usuario"
                                value={nome}
                                onChangeText={setNome}
                            />
                        </View>
                        <View style={{width: '100%'}}>
                            <Text style={styles.label}>Email: </Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Digite o endereço de email"
                                value={email}
                                onChangeText={setEmail}
                            />
                        </View>
                        <View style={{flexDirection: 'row', justifyContent: 'space-between', width: '70%', marginTop: 20, marginBottom: 20}}>
                            <Pressable onPress={salvarUsuario}>
                                <Text style={styles.botaoadd}>Adicionar</Text>
                            </Pressable>
                            <Pressable onPress={() => navigation.navigate("Usuarios")}>
                                <Text style={styles.botaovoltar}>Voltar</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
        </View>
    )
}

export default Addusuario;