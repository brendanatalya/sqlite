import React from 'react';
import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: '#000000ff',
  },
  
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  navbar: {
    backgroundColor: '#3b006348',
    width: '100%',
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  }, 

  imagemnav: {
    height: 80,
    width: 200,
    resizeMode: 'contain',
  },

  titulo1: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
    fontStyle: 'italic',
    backgroundColor: '#10163aff',
    padding: 10,
    width: '100%',
    textAlign: 'center',
  },

  titulo2: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f111abe',
    marginBottom: 10,
    fontStyle: 'italic',
    backgroundColor: '#bec8ffea',
    borderRadius: 10,
    padding: 15,
    width: '50%',
    textAlign: 'center',
    alignSelf: 'center',
    marginTop: 20,
  },

  textopadrao: {
    color: 'white',
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'justify',
  },

  hexatombeimg: {
    width: '100%',
    resizeMode: 'contain',
    height: 300,
    marginBottom: 20,
  },

  //flatlist

  itens: {
    borderColor: '#ff000060',
    borderWidth: 1.2,
    borderRadius: 10,
    padding: 6,
    margin: 5,
    alignItems: 'center',
  },

  centralizar: {
    justifyContent: 'center',
    marginLeft: 15,
  },

  texto:{
    color: '#db9b9bff',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10
  },

  //tela de usuarios
  titulousuarios: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
    textAlign: 'center',
  },

  addusuario: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 20,
    marginTop: 20,
    textAlign: 'center',
    backgroundColor: '#500085ff',
    padding: 10,
    borderRadius: 10,
    width: '40%',
    alignSelf: 'center',
  },

  excluir: {
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    backgroundColor: '#810085c0',
    borderRadius: 10,
    padding: 7,
    alignSelf: 'center',
  },

  //addusuario
  tituloadd: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
    backgroundColor: '#10163aff',
    padding: 20,
    textAlign: 'center',
    margin: 20,
    borderRadius: 10,
  },

  input: {
    borderColor: '#500085ff',
    borderWidth: 2,
    borderRadius: 8,
    color: '#000',
    marginBottom: 20,
    width: '100%',
    padding: 10,
    height: 40,
  },

  label: {
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'left',
    width: '75%',
    marginBottom: 10,
  },

  botaoadd: {
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    backgroundColor: '#3e0085c0',
    borderRadius: 10,
    padding: 12,
  },

  botaovoltar: {
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    backgroundColor: '#000000ff',
    borderRadius: 10,
    padding: 12,
  }

});