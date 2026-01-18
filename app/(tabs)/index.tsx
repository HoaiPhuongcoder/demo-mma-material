import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect } from "expo-router";
import {
  CalendarCheck,
  Check,
  Circle,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react-native";
import { useCallback, useState } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Todo = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: number;
};

export const STORAGE_KEY = "todos";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  // Load todos from AsyncStorage when screen is focused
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
    }, []),
  );

  const toggleTodo = async (id: string) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    );
    setTodos(updatedTodos);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos));
  };

  const deleteTodo = async (id: string) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos));
  };

  const confirmDeleteTodo = (id: string) => {
    Alert.alert(
      "Delete Task",
      "Are you sure you want to delete this task?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteTodo(id),
        },
      ],
      { cancelable: true },
    );
  };

  const renderTodoItem = ({ item }: { item: Todo }) => {
    return (
      <View
        className={`flex-row items-center p-4 mb-3 rounded-2xl border-1 ${
          item.completed
            ? "bg-violet-50 border-violet-200"
            : "bg-white border-violet-300"
        } shadow-sm`}
      >
        <View className="flex-1">
          <Text
            className={`font-semibold text-xl  text-primary ${
              item.completed ? " line-through" : ""
            }`}
            numberOfLines={2}
          >
            {item.title}
          </Text>
          <Text
            className={`flex-1 text-base ${
              item.completed ? "text-slate-400 line-through" : "text-slate-800"
            }`}
            numberOfLines={2}
          >
            {item.description}
          </Text>
        </View>

        {/* Action Buttons */}
        <View className="flex-row items-center gap-2 ml-2">
          <>
            <TouchableOpacity
              onPress={() => router.push(`/todo/${item.id}/edit`)}
              className="w-9 h-9 rounded-xl bg-violet-100 items-center justify-center"
            >
              <Pencil size={18} color="#8B8DD8" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => confirmDeleteTodo(item.id)}
              className="w-9 h-9 rounded-xl bg-violet-100 items-center justify-center"
            >
              <Trash2 size={18} color="#8B8DD8" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => toggleTodo(item.id)}
              className={`w-7 h-7 rounded-full items-center justify-center mr-3 ${
                item.completed ? "bg-violet-400" : "border-2 border-violet-300"
              }`}
            >
              {item.completed && (
                <Check size={16} color="#fff" strokeWidth={3} />
              )}
            </TouchableOpacity>
          </>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-violet-50"
    >
      {/* Header */}
      <View className="bg-primary pt-12 pb-5 px-6  shadow-lg">
        <View className="flex-row items-center justify-between  mb-2">
          <Text className="text-2xl font-bold text-white ml-3">TODO APP</Text>
          <CalendarCheck color="#fff" size={28} />
        </View>
      </View>

      {/* Todo List */}
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={renderTodoItem}
        contentContainerStyle={{ padding: 24, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="items-center py-16">
            <Circle size={64} color="#8B8DD8" strokeWidth={1} />
            <Text className="text-violet-400 mt-4 text-lg">No tasks yet</Text>
            <Text className="text-violet-300 mt-1">Add one below!</Text>
          </View>
        }
      />

      {/* Input Area */}
      <View className="ml-auto p-5">
        <TouchableOpacity
          onPress={() => router.push("/todo/new")}
          className="w-16 h-16 bg-primary rounded-full items-center justify-center shadow-md"
        >
          <Plus size={28} color="#fff" strokeWidth={2.5} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
