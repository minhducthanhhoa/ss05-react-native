import React, { useState } from 'react'
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from 'react-native';
import TodoItem from './TodoItem';

interface Todo {
  id: string;
  text: string;
}
export default function TodoList() {
    const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');

  const handleAddTodo = () => {
    if (newTodo.trim() !== '') {
      const newId = Date.now().toString(); 
      const newTodoItem = { id: newId, text: newTodo };
      setTodos([...todos, newTodoItem]); 
      setNewTodo(''); 
    }
  };

  const handleDeleteTodo = (idToDelete: string) => {
    const updatedTodos = todos.filter((todo) => todo.id !== idToDelete);
    setTodos(updatedTodos); 
  };

  return (
    <View style={styles.container}>
        <Text style={styles.header}>Ứng dụng Ghi chú</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Nhập ghi chú mới..."
            value={newTodo}
            onChangeText={setNewTodo}
            onSubmitEditing={handleAddTodo} 
          />
          <TouchableOpacity onPress={handleAddTodo} style={styles.addButton}>
            <Text style={styles.buttonText}>Thêm</Text>
          </TouchableOpacity>
        </View>

        {todos.length > 0 ? (
          <ScrollView style={styles.list}>
            {todos.map((item) => (
              <TodoItem
                key={item.id}
                todo={item} 
                onDelete={() => handleDeleteTodo(item.id)}
              />
            ))}
          </ScrollView>
        ) : (
          <Text style={styles.emptyText}>Chưa có ghi chú nào. Hãy thêm ghi chú mới! 📝</Text>
        )}
      </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: "center",
    alignItems: "center"
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  textInput: {
    flex: 1,
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: '#fff',
    marginRight: 10,
  },
  addButton: {
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  list: {
    flex: 1,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 16,
    marginTop: 50,
  },
});