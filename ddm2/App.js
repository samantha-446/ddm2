import { StatusBar } from 'expo-status-bar';
import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Pressable,
  Animated,
  TextInput,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.titulo}>📝 Minhas Tarefas</Text>
    </View>
  );
}

function TaskItem({ item, onRemove, onEdit }) {
  const slideAnim = useRef(new Animated.Value(-50)).current;

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={[styles.card, { transform: [{ translateY: slideAnim }] }]}>
      <Text style={styles.tarefa}>{item.text}</Text>
      <View style={styles.botaoContainer}>
        <Pressable
          onPress={() => onEdit(item)}
          style={styles.botaoEditar}
        >
          <Text style={styles.textoBotao}>Editar</Text>
        </Pressable>
        <Pressable
          onPress={() => {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            onRemove(item.id);
          }}
          style={styles.botaoExcluir}
        >
          <Text style={styles.textoBotao}>Excluir</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
}

function TaskInput({ onAdd, editingTask, onUpdate, cancelarEdit }) {
  const [texto, setTexto] = useState('');

  useEffect(() => {
    if (editingTask) setTexto(editingTask.text);
  }, [editingTask]);

  const handleAddOrUpdate = () => {
    if (texto.trim() === '') return;
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    if (editingTask) {
      onUpdate(editingTask.id, texto);
    } else {
      onAdd(texto);
    }
    setTexto('');
  };

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        placeholder="Digite uma tarefa"
        placeholderTextColor="#666"
        value={texto}
        onChangeText={setTexto}
      />
      <Pressable onPress={handleAddOrUpdate} style={styles.botaoAdicionar}>
        <Text style={styles.textoBotao}>{editingTask ? 'Atualizar' : 'Adicionar'}</Text>
      </Pressable>
      {editingTask && (
        <Pressable onPress={cancelarEdit} style={styles.botaoCancelar}>
          <Text style={styles.textoBotao}>Cancelar</Text>
        </Pressable>
      )}
    </View>
  );
}

// App principal
export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  const adicionarTarefa = (texto) => {
    const novaTarefa = { id: Date.now().toString(), text: texto };
    setTarefas([novaTarefa, ...tarefas]);
  };

  const removerTarefa = (id) => {
    setTarefas(tarefas.filter((t) => t.id !== id));
  };

  const iniciarEdicao = (task) => {
    setEditingTask(task);
  };

  const atualizarTarefa = (id, texto) => {
    setTarefas(
      tarefas.map((t) => (t.id === id ? { ...t, text: texto } : t))
    );
    setEditingTask(null);
  };

  const cancelarEdicao = () => {
    setEditingTask(null);
  };

  return (
    <View style={styles.container}>
      <Header />
      <TaskInput
        onAdd={adicionarTarefa}
        editingTask={editingTask}
        onUpdate={atualizarTarefa}
        cancelarEdit={cancelarEdicao}
      />

      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem
            item={item}
            onRemove={removerTarefa}
            onEdit={iniciarEdicao}
          />
        )}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F0FE',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#BBB',
    borderRadius: 10,
    padding: 12,
    marginRight: 10,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 3,
  },
  tarefa: {
    fontSize: 16,
    color: '#333',
    flex: 1,
    marginRight: 10,
  },
  botaoContainer: {
    flexDirection: 'row',
  },
  botaoAdicionar: {
    backgroundColor: '#16A34A',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  botaoEditar: {
    backgroundColor: '#2563EB',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginRight: 5,
  },
  botaoExcluir: {
    backgroundColor: '#DC2626',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  botaoCancelar: {
    backgroundColor: '#F59E0B',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginLeft: 5,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
