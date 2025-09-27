import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: '#e03a3aff',
        alignContent: 'center',
        paddingTop: 20,
        paddingBottom: 16,
        paddingRight: 16,
    },
    ContainerElement: {
        alignSelf: 'center',
        backgroundColor: '#ff9090ff',
        borderWidth: 2,
        borderColor: 'black',
        marginBottom: 15,
        color: 'black',
        width: 320,
        height: 450
    },
    primeiroTexto: {
        alignSelf: 'center',
        marginRight: 10,
        fontWeight: 'bold',
        fontSize: 25,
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
})

export default styles;