import Input from "../commons/Input";
import { SetStateAction, useState } from "react";
import { ButtonType } from "../commons/Button";
import { Smile, FileText, Camera, Mic, ArrowBigRight } from "lucide-react-native";
import { View } from "react-native";
import Button from "../commons/Button";
import { useTheme } from "@/theme/ThemeProvider";



const ChatBottom = ({ messages, setMessages }: { messages: any[], setMessages: React.Dispatch<SetStateAction<any[]>> }) => {
    const [message, setMessage] = useState("");
    const { theme } = useTheme();


    const leftButtons: ButtonType[] = [
        { title: "", icon: Smile, onPress: () => { } }
    ];

    const rightButtons: ButtonType[] = [
        { title: "", icon: FileText, onPress: () => { } },
        { title: "", icon: Camera, onPress: () => { } }
    ];


    /*Function to submit the messages, it prepends the previous list with the new message*/
    const handleSubmit = () => {

        if (message.length === 0) return;

        setMessages(prev => [
            { id: messages.length + 1, message: message, personal: true },
            ...prev
        ]);

        setMessage("");
    }
    return (
        <View className="w-full flex gap-2 items-center flex-row px-5 pt-5 pb-2" style={{
            backgroundColor: theme.background
        }}>
            <Input
                value={message}
                onChangeText={setMessage}
                componentStyle={{ flex: 1 }}
                keyboardKeyType="default"
                multiline={true}
                placeholder="Write something"
                leftButtons={leftButtons}
                rightButtons={rightButtons}
                onSubmitEditing={handleSubmit}
            />

            {message.length === 0 ? <Button icon={Mic} componentStyle={{
                backgroundColor: theme.accent,
                width: "auto",
                borderRadius: 20
            }}
                textStyle={{ color: theme.textPrimary }}
            /> : <Button icon={ArrowBigRight} 
            onPress={handleSubmit} componentStyle={{
                backgroundColor: theme.accent,
                width: "auto"
            }}
                textStyle={{ color: theme.textPrimary }}
            />}
        </View>
    );
};

export default ChatBottom;
