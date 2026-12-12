
import React, { forwardRef } from "react";
import {
    TextInput,
    TextStyle,
    ViewStyle,
    TextInputProps,
} from "react-native";
import { useTheme } from "@/theme/ThemeProvider";

interface InputProps {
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
    onKeyPress?: TextInputProps["onKeyPress"];
}

type InputRef = React.ElementRef<typeof TextInput>;

const Input = forwardRef<InputRef, InputProps>(
    (
        {
            value,
            onChangeText,
            onKeyPress,
            multiline = false,
            noOfLines = 1,
            placeholder,
            secureTextEntry,
            keyboardType,
            componentStyle = {},
            textStyle = {},
            limit,
        },
        ref
    ) => {
        const { theme } = useTheme();

        return (
            <TextInput
                ref={ref}
                className="w-full h-12 px-4 py-3 rounded-2xl shadow-lg"
                value={value}
                onChangeText={(text) => {
                    if (limit !== undefined && text.length > limit) return;
                    onChangeText?.(text);
                }}
                onKeyPress={onKeyPress}
                placeholder={placeholder}
                placeholderTextColor={textStyle.color || theme.textPrimary}
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType}
                multiline={multiline}
                numberOfLines={noOfLines}
                textAlignVertical="top"
                style={[
                    {
                        ...componentStyle,
                        backgroundColor: componentStyle.backgroundColor || theme.inputBackground,
                        color: textStyle.color || theme.textPrimary,
                        borderColor: componentStyle.borderColor || theme.primary,
                        borderWidth: componentStyle.borderWidth || 1,
                    },
                    textStyle,
                ]}
                maxLength={limit}
            />
        );
    }
);

Input.displayName = "Input";

export default Input;
