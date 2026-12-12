import { useState } from "react";
import { Pressable, View } from "react-native";
import { Menu } from "react-native-paper";

interface BottomMenuProps {
    children: React.ReactNode;
}

export default function BottomMenu({ children }: BottomMenuProps) {
    const [visible, setVisible] = useState(false);

    const closeMenu = () => setVisible(false);

    return (
        <View>
            <Menu
                visible={visible}
                onDismiss={closeMenu}
                anchor={
                    <Pressable onPress={() => setVisible(true)}>
                        {children}
                    </Pressable>
                }
            >
                <Menu.Item
                    leadingIcon="account"
                    onPress={closeMenu}
                    title="View Profile"
                />

                <Menu.Item
                    leadingIcon="settings"
                    onPress={closeMenu}
                    title="Settings"
                />

                <Menu.Item
                    leadingIcon="logout"
                    onPress={closeMenu}
                    title="Logout"
                />
            </Menu>
        </View>
    );
}