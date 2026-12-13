import { View } from "react-native";
import Input from "../commons/Input";
import { useState } from "react";


const ChatBottom = () => {


    const [message, setMessage] = useState("");


    return <View 
  className="w-full h-28 bg-transparent p-5">
        <Input value={message} onChangeText={(e) => setMessage(e)} componentStyle={{
            width: "100%"
        }}
        placeholder="Write something"
        />
    </ View>
}


export default ChatBottom;