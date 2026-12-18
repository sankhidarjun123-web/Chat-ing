
import { LucideIcon } from "lucide-react-native";
import {
    View,
    Text,
    Pressable
} from "react-native";
import { useState, useRef } from "react";
import { useTheme } from "../../theme/ThemeProvider";

export type DropDownOption = {
    id: string;
    name: string;
    icon: LucideIcon;
    onPress: () => void;
};

const DropDown = ({
    children,
    dropDownOptions,
    className = ""
}: {
    children: React.ReactNode;
    dropDownOptions: DropDownOption[];
    className?: string;
}) => {
    const { theme } = useTheme();

    const [open, setOpen] = useState(false);

    const [butPos, setButPos] = useState({
        x: 0,
        y: 0,
        width: 0,
        height: 0
    });

    const buttonRef = useRef<React.ElementRef<typeof View>>(null);

    const handleDropDownOpen = () => {
        buttonRef.current?.measureInWindow((x, y, width, height) => {
            setButPos({ x, y, width, height });
            setOpen(prev => !prev);
        });
    };

    return (
        <View className={className}>
            <View ref={buttonRef} collapsable={false}>
                <Pressable onPress={handleDropDownOpen} className={`rounded-full p-2 
                    active:bg-[var(--surface-secondary)]`}>
                    {children}
                </Pressable>
            </View>

            {open && (
                <View
                    className="flex gap-3"
                    style={{
                        position: "absolute",
                        top: butPos.height + 8,
                        zIndex: 999,
                        right: 0,
                        width: 160,
                        backgroundColor: theme.surfaceSecondary,
                        borderRadius: 8,
                        padding: 8,
                        elevation: 8,
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 0 },
                        shadowOpacity: 0.2,
                        shadowRadius: 8
                    }}
                >
                    {dropDownOptions.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Pressable
                                key={item.id}
                                onPress={item.onPress}
                                className="w-full p-2 flex gap-2 items-center active:bg-[var(--surface)] rounded-md flex-row"
                            >
                                <Icon size={18} color={theme.textSecondary} />
                                <Text style={{ color: theme.textSecondary }}>
                                    {item.name}
                                </Text>
                            </Pressable>
                        );
                    })}
                </View>
            )}
        </View>
    );
};

export default DropDown;
