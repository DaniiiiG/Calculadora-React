import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {

	const [cont, setCont] = useState(0);
  const [somado, setSomado] = useState(0);

	function somarUm(number: any) {
    let resultado = `${cont}${number}`
    setCont(Number(resultado))
    console.log(resultado)
	}

	function somarTudo(conti: number) {
		setSomado(somado+conti)
    setCont(0)
	}

  function apagar() {
    setCont(0)
    setSomado(0)
  }


	return (
		<SafeAreaView style={styles.content}>
			<View style={styles.line}>
				<Text onPress={() => somarUm(0)}>0</Text>	<Text onPress={() => somarUm(1)}>1</Text>  <Text onPress={() => somarUm(2)}>2</Text>
			</View>
			<View style={styles.line}>
				<Text onPress={() => somarUm(3)}>3</Text>	<Text onPress={() => somarUm(4)}>4</Text>  <Text onPress={() => somarUm(5)}>5</Text>
			</View>
			<View style={styles.line}>
				<Text onPress={() => somarUm(6)}>6</Text>	<Text onPress={() => somarUm(7)}>7</Text>  <Text onPress={() => somarUm(8)}>8</Text>
			</View>
			<View style={styles.line}>
				<Text onPress={() => somarUm(9)}>9</Text> <Text  onPress={() => somarTudo(cont)}>+</Text> <Text onPress={() => apagar()}>C</Text>
			</View>
      <View>{cont}</View>
      <View>Resultado: {somado}</View>
			
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	content: {
		alignItems: "center"
	},

	botao: {
		backgroundColor: "blue",
		width: 200,
		borderRadius: 20
	},

	line: {
		flexDirection: "row",
		gap: 20
	}
})