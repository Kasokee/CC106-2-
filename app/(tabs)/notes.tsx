import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    TextInput,
    View,
} from "react-native";

/**
 * TypeScript type for one Note item.
 */
type Note = {
  id: string;
  text: string;
  done: boolean;
};

/**
 * Props type for the Header component.
 */
type HeaderProps = {
  total: number;
  done: number;
};

/**
 * Props type for the NoteItem component.
 */
type NoteItemProps = {
  item: Note;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

/**
 * Header component
 */
function Header({ total, done }: HeaderProps) {
  return (
    <View style={styles.header}>
      <ThemedText type="title" style={styles.title}>
        NOTES APP
      </ThemedText>
      <ThemedText style={styles.subtitle}>
        Total: {total} • Done: {done}
      </ThemedText>
    </View>
  );
}

/**
 * NoteItem component
 */
function NoteItem({ item, onToggle, onDelete }: NoteItemProps) {
  return (
    <View style={styles.itemRow}>
      {/* Checkbox */}
      <Pressable style={styles.checkbox} onPress={() => onToggle(item.id)}>
        <ThemedText style={styles.checkboxText}>
          {item.done ? "✓" : ""}
        </ThemedText>
      </Pressable>

      {/* Note text */}
      <ThemedText style={[styles.itemText, item.done && styles.itemDone]}>
        {item.text}
      </ThemedText>

      {/* Delete button */}
      <Pressable
        style={({ pressed }) => [
          styles.delBtn,
          pressed && styles.delBtnPressed,
        ]}
        onPress={() => onDelete(item.id)}
      >
        <ThemedText style={styles.delBtnText}>DEL</ThemedText>
      </Pressable>
    </View>
  );
}

/**
 * Main Notes component
 */
export default function NotesScreen() {
  const router = useRouter();
  const [text, setText] = useState<string>("");
  const [notes, setNotes] = useState<Note[]>([
    { id: "1", text: "Learn core RN components", done: false },
    { id: "2", text: "Practice useState + props", done: true },
  ]);

  const doneCount = useMemo(() => {
    return notes.filter((n) => n.done).length;
  }, [notes]);

  useEffect(() => {
    console.log("Notes updated:", notes.length);
  }, [notes]);

  function addNote() {
    const trimmed = text.trim();
    if (!trimmed) return;

    setNotes((prev) => [
      { id: String(Date.now()), text: trimmed, done: false },
      ...prev,
    ]);
    setText("");
  }

  function toggleNote(id: string) {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, done: !note.done } : note,
      ),
    );
  }

  function deleteNote(id: string) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }

  function handleLogout() {
    // Navigate back to login screen
    router.replace("/(auth)/login");
  }

  return (
    <ThemedView style={styles.page}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Scrollable Content */}
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <Header total={notes.length} done={doneCount} />

          {/* Input Section */}
          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <ThemedText style={styles.label}>New Note</ThemedText>
              <TextInput
                value={text}
                onChangeText={setText}
                placeholder="Type a note..."
                style={styles.input}
                placeholderTextColor="#9ca3af"
              />
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.btn,
                pressed && styles.btnPressed,
              ]}
              onPress={addNote}
            >
              <ThemedText style={styles.btnText}>Add Note</ThemedText>
            </Pressable>
          </View>

          {/* Notes List */}
          <View style={styles.listContainer}>
            {notes.length === 0 ? (
              <ThemedText style={styles.emptyText}>
                No notes yet. Add one above.
              </ThemedText>
            ) : (
              notes.map((item) => (
                <NoteItem
                  key={item.id}
                  item={item}
                  onToggle={toggleNote}
                  onDelete={deleteNote}
                />
              ))
            )}
          </View>
        </ScrollView>

        {/* Fixed Logout Button at Bottom */}
        <View style={styles.logoutContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.logoutBtn,
              pressed && styles.logoutBtnPressed,
            ]}
            onPress={handleLogout}
          >
            <ThemedText style={styles.logoutBtnText}>Logout</ThemedText>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },

  keyboardView: {
    flex: 1,
  },

  container: {
    padding: 24,
    paddingBottom: 100,
    maxWidth: 440,
    width: "100%",
    alignSelf: "center",
  },

  header: {
    marginBottom: 32,
    alignItems: "center",
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 8,
    color: "#111827",
  },

  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
  },

  form: {
    gap: 20,
    marginBottom: 32,
  },

  inputContainer: {
    gap: 8,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginLeft: 4,
  },

  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "white",
    fontSize: 16,
    color: "#111827",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },

  btn: {
    backgroundColor: "#16a34a",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#16a34a",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  btnPressed: {
    backgroundColor: "#15803d",
    transform: [{ scale: 0.98 }],
  },

  btnText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.5,
  },

  listContainer: {
    gap: 12,
  },

  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },

  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#16a34a",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
  },

  checkboxText: {
    fontWeight: "800",
    color: "#16a34a",
    fontSize: 16,
  },

  itemText: {
    flex: 1,
    fontSize: 15,
    color: "#111827",
  },

  itemDone: {
    textDecorationLine: "line-through",
    color: "#9ca3af",
  },

  delBtn: {
    backgroundColor: "#ef4444",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    shadowColor: "#ef4444",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
  },

  delBtnPressed: {
    backgroundColor: "#dc2626",
    transform: [{ scale: 0.95 }],
  },

  delBtnText: {
    color: "white",
    fontWeight: "700",
    fontSize: 12,
    letterSpacing: 0.5,
  },

  emptyText: {
    textAlign: "center",
    color: "#9ca3af",
    fontSize: 15,
    marginTop: 32,
  },

  logoutContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#f9fafb",
    paddingHorizontal: 24,
    paddingVertical: 16,
    paddingBottom: Platform.OS === "ios" ? 32 : 16, // Extra padding for iOS safe area
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },

  logoutBtn: {
    backgroundColor: "#d62626",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    maxWidth: 440,
    width: "100%",
    alignSelf: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },

  logoutBtnPressed: {
    backgroundColor: "red",
    transform: [{ scale: 0.98 }],
  },

  logoutBtnText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.5,
  },
});
