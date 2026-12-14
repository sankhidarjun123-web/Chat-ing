import Input from "../commons/Input";
import { useState } from "react";
import { ButtonType } from "../commons/Button";
import { Smile, FileText, Camera, Mic } from "lucide-react-native";
import { View } from "react-native";
import Button from "../commons/Button";
import { useTheme } from "@/theme/ThemeProvider";



const ChatBottom = () => {
    const [message, setMessage] = useState("");
    const { theme } = useTheme();


    const leftButtons: ButtonType[] = [
        { title: "", icon: Smile, onPress: () => { } }
    ];

    const rightButtons: ButtonType[] = [
        { title: "", icon: FileText, onPress: () => { } },
        { title: "", icon: Camera, onPress: () => { } }
    ];

    return (
            <View className="w-full flex gap-2 bg-transparent items-center flex-row px-5 pt-5 pb-2">
                <Input
                    value={message}
                    onChangeText={setMessage}
                    componentStyle={{ flex: 1 }}
                    keyboardKeyType="search"
                    placeholder="Write something"
                    leftButtons={leftButtons}
                    rightButtons={rightButtons}
                />

                <Button icon={Mic} componentStyle={{
                    backgroundColor: theme.accent,
                    width: "auto",
                    borderRadius: 20
                }}
                    textStyle={{ color: theme.textSecondary }}
                />
            </View>
    );
};

export default ChatBottom;
