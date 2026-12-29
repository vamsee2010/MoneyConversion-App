import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const API_BASE = 'http://YOUR_BACKEND_IP:8080/api/v1'; // Replace with your deployed backend

export default function App() {
  const [amount, setAmount] = useState('1');
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('INR');
  const [result, setResult] = useState(null);
  const [currencies, setCurrencies] = useState(['USD', 'EUR', 'INR', 'GBP', 'JPY']);

  useEffect(() => {
    fetchCurrencies();
  }, []);

  const fetchCurrencies = async () => {
    try {
      const res = await fetch(`${API_BASE}/currencies`);
      const data = await res.json();
      const codes = data.map(c => c.iso_code).slice(0, 50);
      setCurrencies(codes);
    } catch (e) {
      console.warn('Using fallback currencies');
    }
  };

  const convert = async () => {
    try {
      const res = await fetch(`${API_BASE}/convert?from=${from}&to=${to}&amount=${amount}`);
      const data = await res.json();
      setResult(data);
    } catch (e) {
      Alert.alert('Error', 'Failed to convert. Check backend.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Money Conversion</Text>
      <TextInput
        style={styles.input}
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        placeholder="Amount"
      />
      <Picker selectedValue={from} onValueChange={setFrom}>
        {currencies.map(c => <Picker.Item key={c} label={c} value={c} />)}
      </Picker>
      <Text style={styles.arrow}>→</Text>
      <Picker selectedValue={to} onValueChange={setTo}>
        {currencies.map(c => <Picker.Item key={c} label={c} value={c} />)}
      </Picker>
      <Button title="Convert" onPress={convert} />
      {result && (
        <View style={styles.result}>
          <Text>{result.amount} {result.from} = {result.converted?.toFixed(2)} {result.to}</Text>
          <Text>Rate: {result.rate}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 5 },
  arrow: { textAlign: 'center', fontSize: 20, marginVertical: 10 },
  result: { marginTop: 20, padding: 10, backgroundColor: '#f0f0f0', borderRadius: 5 },
});
