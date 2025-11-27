import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Image, Pressable, FlatList} from 'react-native';
import React, { useRef, useEffect, useState } from 'react';
import { NavigationContainer, useNavigation} from '@react-navigation/native';
import styles from './style';

import Addusuario from './addusuario';
import { deleteUsuario, getUsuario, openDatabase} from '../banco/config';

const Usuarios=()=> {

    const navigation = useNavigation<any>();
    const [dados, setDados] = useState<any[]>([]);
    const dbRef = useRef<any>(null);

    useEffect(() => {
        async function carregarDados() {
            try {
                const banco = await openDatabase();  
                dbRef.current = banco;          // abre o banco

                const resultado = await getUsuario(banco);  // busca os dados
                setDados(resultado);                       // salva no state
            } catch (err) {
                console.log("Erro ao carregar:", err);
            }
        }

        carregarDados();
    }, []);

    return(
        <View style={styles.fundo}>
            <ScrollView>
                <View style={styles.navbar}>
                    <Image style={styles.imagemnav} source={require('../assets/op-logo.png')}/>
                </View>

                <Text style={styles.titulousuarios}>Usuarios inscritos para receber novidades</Text>
                <Pressable onPress={() => navigation.navigate("Addusuario")}>
                    <Text style={styles.addusuario}>Adicionar usuario</Text>
                </Pressable>
                <FlatList
                    style={{width: '92%', alignSelf: 'center', }}
                    scrollEnabled={false}
                    data={dados}
                    keyExtractor={item => item.ID_US.toString()}
                    renderItem={({ item }) => (
                        <View style={{
                            flexDirection: "row",
                            padding: 10,
                            borderBottomWidth: 1,
                            borderColor: "#ccc",
                            alignItems: "center"
                        }}>
                        <Text style={{ width: 150, color: '#fff' }}>{item.NOME_US}</Text>
                        <Text style={{ width: 150, color: '#fff' }}>{item.EMAIL_US}</Text>
                        <Pressable onPress={async () => {   
                             await deleteUsuario(dbRef.current, item.ID_US);
                             const r = await getUsuario(dbRef.current);
                             setDados(r);}}>
                            <Text style={styles.excluir}>Excluir</Text>
                        </Pressable>
                        </View>
                    )}
                    />
            </ScrollView>
        </View>
    )
}

export default Usuarios;