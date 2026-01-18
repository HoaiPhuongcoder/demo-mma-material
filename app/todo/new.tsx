import { STORAGE_KEY } from "@/app/(tabs)";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import {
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

const AddTodo = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleAddTodo = async () => {
    if (!title.trim()) return;

    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      const todos: Todo[] = stored ? JSON.parse(stored) : [];

      const newTodo: Todo = {
        id: Date.now().toString(),
        title: title.trim(),
        description: description.trim(),
        completed: false,
        createdAt: Date.now(),
      };

      todos.push(newTodo);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));

      router.back();
    } catch (error) {
      console.log("Error adding todo:", error);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <ScrollView className="flex-1 bg-white">
        <View className="p-6 mt-5">
          <View className="mb-6 py-2">
            <TextInput
              placeholder="Title"
              value={title}
              onChangeText={setTitle}
              className="border-b border-slate-300 pb-3 text-base text-slate-800"
              placeholderTextColor="#94a3b8"
            />
          </View>

          <View className="mb-6 py-2">
            <TextInput
              placeholder="Description"
              value={description}
              onChangeText={setDescription}
              className="border-b border-slate-300 pb-3 text-base text-slate-800"
              placeholderTextColor="#94a3b8"
            />
          </View>

          <TouchableOpacity
            onPress={handleAddTodo}
            className="bg-primary rounded-xl py-4 items-center shadow-md"
            activeOpacity={0.8}
          >
            <Text className="text-white font-semibold text-lg">ADD</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default AddTodo;
