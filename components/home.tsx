import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Image, FlatList} from 'react-native';
import React, { useEffect, useState } from 'react';
import { NavigationContainer, useNavigation} from '@react-navigation/native';
import styles from './style';

import { getHexatombe, openDatabase} from '../banco/config';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';

const Home=()=> {

    const [dados, setDados] = useState<any[]>([]);

    useEffect(() => {
        async function carregarDados() {
            try {
                const db = await openDatabase();           // abre o banco
                const resultado = await getHexatombe(db!);  // busca os dados
                setDados(resultado);                       // salva no state
            } catch (err) {
                console.log("Erro ao carregar:", err);
            }
        }

        carregarDados();
    }, []);

    const imagensHexa: any = {
        "dalmo.webp": require('../assets/dalmo.webp'),
        "jae.webp": require('../assets/jae.webp'),
        "aguiar.webp": require('../assets/aguiar.webp'),
        "kemi.webp": require('../assets/kemi.webp'),
        "labirinto.webp": require('../assets/labirinto.webp'),
    };

    
    return(
        <View style={styles.fundo}>
            
            <ScrollView>
                <View style={styles.navbar}>
                    <Image style={styles.imagemnav} source={require('../assets/op-logo.png')}/>
                </View>
                <View style={{alignItems: 'center', justifyContent: 'center'}}>
                    <Text style={styles.titulo1}>Bem-vindo ao NET-ORDEM</Text>
                    <Text style={{color:'white', textAlign:'center', fontSize: 18, margin: 20}}>Anunciamos enfim.....o spin-off de sangue:</Text>
                    
                </View>
                <View style={{alignItems: 'center', justifyContent: 'center', borderColor:'#6800006e', borderWidth: 2, margin: 10, padding: 10, borderRadius: 10}}>
                    <Image style={styles.hexatombeimg} source={require('../assets/Título_Hexatombe.webp')}/>
                    <Text style={{color: 'white', margin: 40}}>É uma campanha de RPG de mesa baseada em Ordem Paranormal RPG: Sobrevivendo ao Horror. 
                        Mestrada pelo streamer, roteirista e diretor 
                        criativo de Enigma do Medo, Cellbit (Rafael Lange), é protagonizada por:</Text>

                    <FlatList
                        scrollEnabled={false}
                        data={dados}
                        style={{width: '80%'}}
                        renderItem={({ item }) => {

                            return (
                                <View style={styles.itens}>
                                    <Image 
                                        source={imagensHexa[item.IMG_PLAYER]} 
                                        style={{width: '100%', height: 200, resizeMode: 'contain'}} 
                                    />
                                    <View style={styles.centralizar}>
                                        <Text style={styles.texto}>{item.NOME_PLAYER}</Text>
                                    </View>
                                </View>
                            );
                        }}
                    />
                </View>
                
                <View>
                    <Text style={styles.titulo1}>Campanhas</Text>
                    <Image 
                        source={require('../assets/ordemparanormal.jpg')} 
                        style={{width: '80%', height: 200, resizeMode: 'contain', alignSelf: 'center', borderRadius: 30}} 
                    />

                    <View style={{margin: 40, padding: 10}}>
                        <Text style={styles.textopadrao}>O universo de Ordem Paranormal surgiu originalmente a partir de campanhas de RPG de mesa em transmissões ao vivo.</Text>
                        <Text  style={styles.textopadrao}>Várias temporadas já foram realizadas, todas transmitidas com episódios semanais através do canal oficial do criador
                            na plataforma de streaming Twitch, com gravações dos episódios sendo disponibilizadas em seu canal do YouTube</Text>
                        <Text style={styles.textopadrao}>Até então, todas as sete temporadas foram realizadas digitalmente em eventos especiais, expandindo a história da Ordem Paranormal
                            de um simples jogo entre amigos para um universo profundo, misterioso e complexo, se tornando o programa de RPG ao vivo mais assistido do Brasil.</Text>
                    </View>

                </View>

                <View>
                    <Text style={styles.titulo1}>Quem criou isso tudo?</Text>
                    
                    <Image 
                        source={require('../assets/cellbit.jpg')} 
                        style={{width: 200, height: 200, resizeMode: 'cover', borderRadius: 100, alignSelf: 'center', marginTop: 20}} 
                    />

                    <Text style={styles.titulo2}>Rafael Lange</Text>

                    <View style={{margin: 20, padding: 70, paddingTop: 2, borderLeftWidth: 2, borderRightWidth: 2, borderColor: '#ffffff50'}}>
                        <Text style={styles.textopadrao}>Rafael iniciou sua carreira produzindo vídeos de jogos e desafios no YouTube, onde
                            rapidamente se destacou por seu estilo dinâmico e pela criação de conteúdos envolvendo enigmas e mistérios. Com o
                            tempo, sua popularidade cresceu, levando-o a migrar também para a Twitch, onde se tornou um dos streamers mais influentes do Brasil.</Text>

                        <Text style={styles.textopadrao}>Com sua habilidade narrativa, Cellbit expandiu o universo de Ordem Paranormal, transformando-o em uma franquia que engloba séries de RPG
                            de mesa, livros e jogos digitais. Seu trabalho combina suspense, criatividade e profundidade emocional, conquistando uma comunidade dedicada.</Text>
                    </View>
                </View>
                                
            </ScrollView>
        </View>
        
    )
}

export default Home;