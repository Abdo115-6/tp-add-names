import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [data, setData] = useState([
    {  name: 'said' },
    {  name: 'yasine' },
    { name: 'kamal' },
  ]);
  const [newName, setNewName] = useState('');



  const addName = () => {
    if (newName.trim() !== '') {
      const newId = (data.length + 1).toString();
      setData([...data, {  name: newName }]);
      setNewName('');
    }
  };

  const renderHeader = () => (
    <View style={styles.row}>
     
      <Text style={[styles.cell, styles.header]}>Name</Text>
    </View>
  );
 const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{item.name}</Text>
    </View>
  );



  return (
    <View style={styles.container}>
       <View style={styles.container}> </View>
       {renderHeader()}

      <FlatList
        data={data}
        renderItem={({ item }) => <Text style={styles.item}>{item.name}</Text>}
        keyExtractor={item => item.id}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter name"
        value={newName}
        onChangeText={setNewName}
      />
      <TouchableOpacity style={styles.button} onPress={addName}>
        <Text style={styles.buttonText}>Ajouter nom</Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  item: {
    fontSize: 18,
    marginVertical: 4,
  },
  input: {
    height: 40,
    borderColor: '#888',
    borderWidth: 1,
    width: '100%',
    marginVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }, row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 8,
  },
  cell: {
    flex: 1,
    fontSize: 16,
    textAlign: 'center',
  },
  header: {
    fontWeight: 'bold',
    backgroundColor: '#f0f0f0',
  },

});

