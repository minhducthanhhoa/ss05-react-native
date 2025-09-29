import React, { useState } from 'react'
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Alert
} from 'react-native';
export default function LoginForm() {
     const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
        console.log('Nút Đăng nhập đã được nhấn!');

    if (!email || !password) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu.');
      return;
    }

    Alert.alert(
      'Đăng nhập Thành công!',
      `Tên đăng nhập: ${email}\nMật khẩu: ${password}`,
      [
        { text: 'OK' }
      ]
    );
  };
  return (
    <View 
      style={styles.container}
    >
      <Text style={styles.title}>Đăng Nhập</Text>
      <Text style={styles.subtitle}>Chào mừng bạn quay trở lại</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập email"
          placeholderTextColor="#888"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập mật khẩu"
          placeholderTextColor="#888"
          secureTextEntry={true}
          value={password}
          onChangeText={setPassword}
        />
      </View>
      
      <TouchableOpacity 
        style={styles.loginButton}
        onPress={handleLogin}
      >
        <Text style={styles.loginButtonText}>Đăng Nhập</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.forgotPassword}>Quên mật khẩu?</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    backgroundColor: '#FFFFFF', 
    justifyContent: 'center', 
    alignItems: "center"
  },
  title: {
    fontSize: 32,
    fontWeight: '700', 
    color: '#1F2937', 
    marginBottom: 8,
    textAlign: 'left',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280', 
    marginBottom: 30,
    textAlign: 'left',
  },
  inputContainer: {
    marginBottom: 15,
    backgroundColor: '#F9FAFB', 
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 15,
  },
  input: {
    height: 50,
    fontSize: 16,
    color: '#1F2937',
  },
  loginButton: {
    backgroundColor: '#1DA1F2',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    
    shadowColor: "#1DA1F2",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5.62,
    elevation: 8, 
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  forgotPassword: {
    marginTop: 20,
    textAlign: 'center',
    color: '#1DA1F2',
    fontSize: 14,
    fontWeight: '500',
  }
});