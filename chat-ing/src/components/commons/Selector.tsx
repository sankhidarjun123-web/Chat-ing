import { TextStyle, ViewStyle, View, Text, Pressable, ScrollView } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { useState } from "react";
import { LucideIcon } from "lucide-react-native";


type SelectorOptions = {
    label?: string;
    value: string;
    icon?: LucideIcon;
    onPress: (...args: any[]) => any | Promise<any>;
    highlight?: boolean;
}
const Selector = ({ title, componentStyle, textStyle, options = [], selectorStyle, selectedValue }: {
    title?: string;
    componentStyle?: ViewStyle;
    textStyle?: TextStyle;
    options?: SelectorOptions[];
    selectorStyle?: ViewStyle;
    selectedValue?: string;
}) => {

    const { theme } = useTheme();
    const [visible, setVisible] = useState(false);

    return <View className="relative">
        {/*Main visible component*/}
        <View className="p-3" style={{
            ...componentStyle,
            borderColor: componentStyle?.borderColor || theme.border,
            borderWidth: componentStyle?.borderWidth || 2,
            borderRadius: componentStyle?.borderRadius || 50,
            backgroundColor: componentStyle?.backgroundColor || theme.surfaceSecondary,
        }}>
            <Pressable className="flex flex-row gap-2" onPress={() => setVisible(prev => !prev)}>
                <Text style={{
                    ...textStyle,
                    color: textStyle?.color || theme.textPrimary
                }}>
                    {title}
                </Text>

                <Text style={{ color: theme.textSecondary }}>
                    ▼
                </Text>
            </Pressable>
        </View>

        {/*Actual selector options*/}
        {visible &&
            <View className="absolute"
                style={{
                    ...selectorStyle,
                    top: "110%",
                    left: 0,
                    right: 0,
                    maxHeight: 180,
                    backgroundColor: theme.surface,
                    borderWidth: 1,
                    borderColor: theme.border,
                    borderRadius: 12,
                    overflow: "hidden",
                    elevation: 8,
                    zIndex: 100,
                }}>
                <ScrollView
                    nestedScrollEnabled
                    keyboardShouldPersistTaps="handled"
                >
                    {options?.map((option: SelectorOptions) => {
                        const Icon = option.icon;

                        return <Pressable
                            key={option.value}
                            onPress={option.onPress}
                            className="p-3 flex flex-row items-center"
                            style={{
                                backgroundColor: option.highlight ? theme.surface : (selectorStyle?.backgroundColor || componentStyle?.backgroundColor || theme.surfaceSecondary)
                            }}
                        >
                            {Icon && <Icon color={option.highlight ? theme.textPrimary : (textStyle?.color || theme.textSecondary)}/>}
                            <Text style={{
                                color: option.highlight ? theme.textPrimary : (textStyle?.color || theme.textSecondary)
                            }}
                            >
                                {option.label}
                            </Text>
                        </Pressable>
                    })}
                </ScrollView>
            </View>
        }
    </View>
}

export default Selector;