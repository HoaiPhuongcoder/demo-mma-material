import { STORAGE_KEY } from "@/app/(tabs)";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect } from "expo-router";
import { CalendarCheck, ChevronLeft, Circle } from "lucide-react-native";
import { useCallback, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";

type Todo = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: number;
};

const Completed = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  // Load todos when screen is focused
  useFocusEffect(
    useCallback(() => {
      const loadTodos = async () => {
        try {
          const stored = await AsyncStorage.getItem(STORAGE_KEY);
          if (stored) {
            setTodos(JSON.parse(stored));
          }
        } catch (error) {
          console.log("Error loading todos:", error);
        }
      };
      loadTodos();
    }, [])
  );
  const renderTodoItem = ({ item }: { item: Todo }) => {
    return (
      <View
        className={`flex-row items-center p-4 mb-3 rounded-2xl bg-white shadow-sm`}
      >
        {/* Toggle Button */}

        {/* Text or Edit Input */}

        <View className="flex-1">
          <Text
            className={`font-semibold text-xl  text-primary  `}
            numberOfLines={2}
          >
            {item.title}
          </Text>
          <Text
            className={`flex-1 text-base  "text-slate-800"`}
            numberOfLines={2}
          >
            {item.description}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View className="bg-slate-100 flex-1">
      {/* Header */}
      <View className="bg-primary pt-12 pb-5 px-6  shadow-lg">
        <View className="flex-row items-center justify-between  mb-2">
          <View className="flex-row gap-2 items-center">
            <TouchableOpacity
              onPress={() => {
                router.back();
              }}
            >
              <ChevronLeft color="#fff" height={28} width={24} />
            </TouchableOpacity>
            <Text className="text-2xl font-bold text-white ml-3">TODO APP</Text>
          </View>
          <CalendarCheck color="#fff" size={28} />
        </View>
      </View>
      <FlatList
        data={todos.filter((todo) => todo.completed)}
        keyExtractor={(item) => item.id}
        renderItem={renderTodoItem}
        contentContainerStyle={{ padding: 24, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="items-center py-16">
            <Circle size={64} color="#cbd5e1" strokeWidth={1} />
            <Text className="text-slate-400 mt-4 text-lg">No tasks yet</Text>
            <Text className="text-slate-300 mt-1">Add one below!</Text>
          </View>
        }
      />
    </View>
  );
};

export default Completed;
