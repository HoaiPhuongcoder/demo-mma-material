import { STORAGE_KEY } from "@/app/(tabs)";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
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

const TodoEdit = () => {
  const { id } = useLocalSearchParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTodo = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          const todos: Todo[] = JSON.parse(stored);
          const todo = todos.find((t) => t.id === id);
          if (todo) {
            setTitle(todo.title);
            setDescription(todo.description);
          } else {
            Alert.alert("Error", "Todo not found");
            router.back();
          }
        }
      } catch (error) {
        console.error("Error loading todo:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadTodo();
    }
  }, [id]);

  const handleUpdate = async () => {
    if (!title.trim()) return;

    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      const todos: Todo[] = stored ? JSON.parse(stored) : [];

      const updatedTodos = todos.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            title: title.trim(),
            description: description.trim(),
          };
        }
        return todo;
      });

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos));
      router.back();
    } catch (error) {
      console.error("Error updating todo:", error);
      Alert.alert("Error", "Failed to update todo");
    }
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <ScrollView className="flex-1 bg-white">
        <View className="p-6 mt-5">
          {/* Title Input */}
          <View className="mb-6 py-2">
            <TextInput
              placeholder="Title"
              value={title}
              onChangeText={setTitle}
              className="border-b border-slate-300 pb-3 text-base text-slate-800"
              placeholderTextColor="#94a3b8"
            />
          </View>

          {/* Description Input */}
          <View className="mb-6 py-2">
            <TextInput
              placeholder="Description"
              value={description}
              onChangeText={setDescription}
              className="border-b border-slate-300 pb-3 text-base text-slate-800"
              placeholderTextColor="#94a3b8"
            />
          </View>

          {/* Buttons Area */}
          <View className="flex-row gap-4 mt-4">
            <TouchableOpacity
              onPress={() => router.back()}
              className="flex-1 bg-slate-400 rounded-xl py-4 items-center shadow-md"
              activeOpacity={0.8}
            >
              <Text className="text-white font-semibold text-lg">Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleUpdate}
              className="flex-1 bg-primary rounded-xl py-4 items-center shadow-md"
              activeOpacity={0.8}
            >
              <Text className="text-white font-semibold text-lg">Update</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default TodoEdit;
