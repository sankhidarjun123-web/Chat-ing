import React, { forwardRef } from "react";
import { ButtonType } from "./Button";
import {
    TextInput,
    TextStyle,
    ViewStyle,
    TextInputProps,
    View,
    ReturnKeyTypeOptions,
} from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import Button from "./Button";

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
    keyboardKeyType?: ReturnKeyTypeOptions;
    leftButtons?: ButtonType[];
    rightButtons?: ButtonType[];
    className?: string;
    onSubmitEditing?: () => void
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
            keyboardKeyType = "done",
            leftButtons = [],
            rightButtons = [],
            className = "",
            onSubmitEditing = () => console.log("Submitted")
        },
        ref
    ) => {
        const { theme } = useTheme();

        return (
            <View className={`flex flex-row gap-2 w-full h-12 rounded-2xl shadow-lg ${className}`}
                style={
                    {
                        ...componentStyle,
                        backgroundColor: componentStyle.backgroundColor || theme.inputBackground,
                        borderColor: componentStyle.borderColor || theme.primary,
                        borderWidth: componentStyle.borderWidth || 1,
                    }
                }
            >

                {/*Buttons on the left side*/}
                {leftButtons.map((b, i) => (
                    <View key={i}>
                        <Button 
                        title={b.title}
                        icon={b.icon}
                        onPress={b.onPress}
                        componentStyle={{ width: "auto", padding: 7, boxShadow: "none", backgroundColor: "transparent", ...b.componentStyle }}
                        textStyle={{ color: theme.textSecondary, ...b.textStyle }}
                        />
                    </ View>
                ))}

                {/*Main text input*/}
                <TextInput
                    returnKeyType={keyboardKeyType}
                    style={{
                        ...textStyle,
                        color: textStyle.color || theme.textPrimary
                    }}
                    onSubmitEditing={onSubmitEditing}
                    ref={ref}
                    className="flex-1 px-4 py-3"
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
                    maxLength={limit}
                />

                {/*Buttons on the right side*/}
                {rightButtons.map((b, i) => (
                    <View key={i}>
                        <Button 
                        title={b.title}
                        icon={b.icon}
                        onPress={b.onPress}
                        componentStyle={{ width: "auto",  padding: 7, boxShadow: "none", backgroundColor: "transparent", ...b.componentStyle }}
                        textStyle={{ color: theme.textSecondary, ...b.textStyle }}
                        />
                    </ View>
                ))}

            </View>
        );
    }
);

Input.displayName = "Input";

export default Input;
