import { View, Pressable, Text } from "react-native";
import { useState } from "react";


type Filter = {
    id: string,
    name: string
}

const Filters = () => {

    const [selected, setSelected] = useState("all");
    const [filters, setFilters] = useState<Filter[]>([
        { id: "all", name: "All" },
        { id: "unseen", name: "Unseen" },
        { id: "rooms", name: "Rooms" },
        { id: "super-rooms", name: "Super Rooms" },
        { id: "favorite", name: "Favorite" }
    ]);


    return (
        <View className="w-full p-5 flex flex-row gap-2 bg-[var(--surface)]">
            {filters.map((filter: Filter) => (
                <Pressable key={filter.id} 
                onPress={() => setSelected(filter.id)}
                className={`p-2 
                ${selected !== filter.id ? "border-[var(--accent)] border" : "bg-[var(--accent)]"} 
                rounded-xl`}>
                    <Text className={`${selected !== filter.id ? "text-[var(--text-primary)]" : 
                        "text-[var(--surface-secondary)]"} text-sm`}>
                        {filter.name}
                    </Text>
                </Pressable>
            ))}

            <Pressable className="p-2 border 
                border-[var(--accent)] rounded-xl">
                <Text className="text-[var(--text-primary)] text-sm">
                    +
                </Text>
            </Pressable>
        </View>);
}


export default Filters;