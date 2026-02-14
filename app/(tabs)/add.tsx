import { View, TextInput, Button, StyleSheet, Text,  } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"

type Book = {
    id : string,
    name : string,
    price : string
}

export default function Add() {
    const [bookName, setBookName] = useState("")
    const [bookPrice, setBookPrice] = useState("")
    const [allBook, setAllBook] = useState<Book[]>([])

    useEffect(() => {

        loadBook()
    }, [allBook])

    async function loadBook() {
        const data = await AsyncStorage.getItem("book")
        if(data !== null){
            setAllBook(JSON.parse(data))
        }
    }

    async function addBook(){
        {/* เตรียมข้อมูล */}
        const book = {
            id : Date.now().toString(),
            name : bookName,
            price : bookPrice
        }

        {/* ทดสอบ */}
        console.log(book)

        const newBook = [...allBook, book]
        await AsyncStorage.setItem("book",JSON.stringify(newBook))
        setAllBook(newBook)

        setBookName("")
        setBookPrice("")
    }


     return (<View style={{ flex: 1, padding: 20, alignItems: "stretch", backgroundColor: '#fff' }}>
    <Text style={{ marginBottom: 5, fontWeight: 'bold' }}>ชื่อหนังสือ</Text>
    <TextInput 
        value={bookName}
        onChangeText={setBookName}
        style={{
            height: 45,
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 10,
            paddingHorizontal: 10,
            marginBottom: 15,
            width: '100%' // กำหนดให้ยาวเต็มพื้นที่
        }} 
    />

    <Text style={{ marginBottom: 5, fontWeight: 'bold' }}>ราคาหนังสือ</Text>
    <TextInput 
        value={bookPrice}
        onChangeText={setBookPrice}
        style={{
            height: 45,
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 10,
            paddingHorizontal: 10,
            marginBottom: 20,
            width: '100%' // กำหนดให้ยาวเท่ากัน
        }} 
    />
    
    {/* ปุ่มบันทึกจะยาวเท่ากับช่องพิมพ์โดยอัตโนมัติเพราะ alignItems: "stretch" */}
    <Button title="บันทึก" onPress={() => addBook()} color="#2D6A4F" />
</View>
     )


}

const myStyles = StyleSheet.create({
    input : {
        width: "80%",
        borderWidth: 1
    }
})


