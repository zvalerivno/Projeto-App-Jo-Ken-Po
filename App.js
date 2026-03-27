import { StatusBar } from 'expo-status-bar';
import { useFonts, LuckiestGuy_400Regular } from '@expo-google-fonts/luckiest-guy';
import { StyleSheet, Text, View, Image, Pressable } from 'react-native';

export default function App() {
  const [fontsLoaded] = useFonts({
      LuckiestGuy_400Regular,
  });

  if (!fontsLoaded) return null;
  return (
    <View style={styles.container}>
        <View style={styles.header}>
            <Text style={styles.titulo}>
              JO - KEN - <Text style={styles.tituloPo}>PO</Text>
            </Text>
        </View>

        <View style={styles.placar}>
            <View style={styles.jogadorA}>
                <Text style={styles.textJogador}>Jogador A</Text>
                <Text style={styles.textPontos}>PONTOS</Text>
                <Text style={styles.numerosPontos}>0</Text>
            </View>

            
            <View style={styles.jogadroB}>
                <Text style={styles.textJogador}>Jogador B</Text>
                <Text style={styles.textPontos}>PONTOS</Text>
                <Text style={styles.numerosPontos}>0</Text>
            </View>
        </View>

        <View style={styles.partida}>
            <View style={styles.jogadorIcone}>
                <Image
                  style={styles.icone}
                  source={require('./assets/images/pessoa.png')}   
                />
                <Text style={styles.textJogadorIcone}>Jogador A</Text>
            </View>

            <View style={styles.vs}>
                <Text style= {styles.titulo}>V<Text style={styles.tituloPo}>S</Text></Text>
            </View>

            <View style={styles.jogadorIcone}>
                <Image
                  style={styles.icone}
                  source={require('./assets/images/pessoa.png')}   
                />
                <Text style={styles.textJogadorIcone}>Jogador B</Text>
            </View>

        </View>         

        <View style={styles.buttonPartida}>
            <Pressable style={styles.botao}>
              <Text style={styles.textoBotao}>INICIAR PARTIDA</Text>
            </Pressable>
        </View> 

        <View style={styles.gestosPartida}>
              <View style={styles.gestos}>
                  <Image
                    style={styles.iconeGesto}
                    source={require('./assets/images/pedra.png')}   
                  />

                  <Text style={styles.textGesto}>PEDRA</Text>
              </View>

              <View style={styles.gestos}>
                   <Image
                      style={styles.iconeGesto}
                      source={require('./assets/images/papel.png')}   
                    />

                    <Text style={styles.textGesto}>PAPEL</Text>
              </View>

              <View style={styles.gestos}>
                    <Image
                      style={styles.iconeGesto}
                      source={require('./assets/images/tesoura.png')}   
                    />

                  <Text style={styles.textGesto}>TESOURA</Text>
              </View>

        </View> 
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#cfcfcf'
  },

  header: {
    flex: 1,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 0,
    backgroundColor: '#38393cc3',
    alignItems: 'center',
    justifyContent: 'center',
    
    borderWidth: 4,
    borderColor: '#5a5a5a'
  },

  titulo: {
      color: '#fff',
      fontFamily: 'LuckiestGuy_400Regular',
      fontSize: 40,
  },

  tituloPo: {
      color: '#e7ad00',
  },

  placar: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginLeft: 5,
    marginRight: 5,
    backgroundColor: '#cfcfcf',
  },

  jogadorA: {
    backgroundColor: '#646262',
    alignItems: 'center',
    width: 130,
    height: 90,
    borderRadius: 10,
  },

  jogadroB: {
    backgroundColor: '#646262',
    alignItems: 'center',
    width: 130,
    height: 90,
    borderRadius: 10,
  },

  textJogador: {
      fontFamily: 'LuckiestGuy_400Regular',
      fontSize: 15,
      color: '#fff',
      marginTop: 5,
  },

  textPontos: {
    fontFamily: 'Verdana',
    fontSize: 12,
    color: '#e7ad00',
    marginTop: 5,
  },

  numerosPontos: {
      fontFamily: 'LuckiestGuy_400Regular',
      fontSize: 30,
      color: '#fff',
  },

  partida: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginLeft: 5,
    marginRight: 5,
    backgroundColor: '#646262',
    borderRadius: 15,
  },

  icone:{
    width: 100,
    height: 100,
  },

  textJogadorIcone: {
    fontFamily: 'LuckiestGuy_400Regular',
    fontSize: 15,
    color: '#fff',
    textAlign: 'center',  
  },

  buttonPartida: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 5,
    marginRight: 5,
    backgroundColor: '#cfcfcf',
  },

  botao: {
    backgroundColor: '#646262',
    alignItems: 'center',
    justifyContent: 'center',
    width: 350,
    paddingVertical: 25,     
    borderRadius: 20,
  },

  textoBotao: {
    fontFamily: 'LuckiestGuy_400Regular',
    fontSize: 25,
    color: '#fff',
  },

  gestosPartida: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginLeft: 5,
    marginRight: 5,
    backgroundColor: '#cfcfcf',
    
  },

  gestos: {
    backgroundColor: '#646262',
    width: 110,
    height:110,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },

  iconeGesto: {
    width: 80,
    height: 80,
  },

  textGesto: {
      fontFamily: 'LuckiestGuy_400Regular',
      fontSize: 15,
      color: '#fff',
  },
});
