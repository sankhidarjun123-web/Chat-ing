import { TextInput, KeyboardAvoidingView, Platform, TextStyle, ViewStyle } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";


const Input = (
    { value, onChangeText, multiline = false, noOfLines = 1, placeholder, secureTextEntry, keyboardType, componentStyle = {}, textStyle = {}, limit }:
        {
            value?: string;
            onChangeText?: (text: string) => void;
            placeholder?: string;
            secureTextEntry?: boolean;
            keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
            componentStyle?: ViewStyle;
            textStyle?: TextStyle;
            limit?: number;
            multiline?: boolean;
            noOfLines?: number;
        }
) => {

    const { theme } = useTheme();


    const handleChangeText = (text: string) => {
        if (limit && text.length > limit) return;

        onChangeText?.(text);
    };

    return (
        <TextInput
            className="w-full h-12 px-4 py-3 rounded-2xl shadow-lg"
            value={value}
            onChangeText={handleChangeText}
            placeholder={placeholder}
            placeholderTextColor={textStyle.color || theme.textPrimary}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            multiline={multiline}
            numberOfLines={noOfLines}
            textAlignVertical="top"
            style={[{
                ...componentStyle,
                backgroundColor: componentStyle.backgroundColor || theme.inputBackground,
                color: textStyle.color || theme.textPrimary,
                borderColor: componentStyle.borderColor || theme.primary,
                borderWidth: componentStyle.borderWidth || 1,
            }]}
            maxLength={limit}
        />

    )
}


export default Input;