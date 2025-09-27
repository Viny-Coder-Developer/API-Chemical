import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: '#3ae064ff',
        alignContent: 'center',
        paddingTop: 20,
        paddingBottom: 16,
        paddingRight: 16,
    },
    ContainerElement: {
        alignSelf: 'center',
        backgroundColor: '#90ffabff',
        borderWidth: 2,
        borderColor: 'black',
        marginBottom: 10,
        color: 'black',
        width: 320,
        height: 430
    },
    primeiroTexto: {
        marginTop: 15,
        marginLeft: 10,
        marginRight: 10,
        fontWeight: 'bold',
        fontSize: 20,
    },
    texto: {
        marginLeft: 10,
        fontWeight: 'bold',
        fontSize: 20,
        marginRight: 10,
    },
    ultimoTexto: {
        marginLeft: 10,
        fontWeight: 'bold',
        fontSize: 20,
        marginBottom: 15,
        marginRight: 10,
    },
    Botao: {
        borderWidth: 3,
        borderColor: 'black',
        marginTop: 20,
        backgroundColor: 'red',
        alignSelf: 'center',
        justifyContent: 'center',
        width: 300,
        height: 80,
    },
    textBotao: {
        fontWeight: 'bold',
        fontFamily: 'Segoe UI',
        textAlign: 'center',
        color: 'white',
        fontSize: 20
    }
})

export default styles;