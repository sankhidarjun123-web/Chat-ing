import Input from "../commons/Input";
import { useState } from "react";
import { ButtonType } from "../commons/Button";
import { Smile, FileText, Camera } from "lucide-react-native";
import { View } from "react-native";

const ChatBottom = () => {
    const [message, setMessage] = useState("");

    const leftButtons: ButtonType[] = [
        { title: "", icon: Smile, onPress: () => { } }
    ];

    const rightButtons: ButtonType[] = [
        { title: "", icon: FileText, onPress: () => { } },
        { title: "", icon: Camera, onPress: () => { } }
    ];

    return (
        <View className="w-full bg-transparent px-5 pt-5 pb-2">
            <Input
                value={message}
                onChangeText={setMessage}
                componentStyle={{ width: "100%" }}
                keyboardKeyType="search"
                placeholder="Write something"
                leftButtons={leftButtons}
                rightButtons={rightButtons}
            />
        </View>
    );
};

export default ChatBottom;
