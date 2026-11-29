import { colors } from "@/Shared/Styles/commonStyles";
import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { FlatList, Keyboard, Modal, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { styles as inputStyles } from "../FormInput/styles";
import { OPTION_HEIGHT, styles } from "./styles";

export type SelectOption = {
  value: string;
  label: string;
  description?: string;
};

type SelectFieldProps = {
  label: string;
  sheetTitle: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  isValid?: boolean;
};

export function SelectField({
  label,
  sheetTitle,
  options,
  value,
  onChange,
  placeholder = "Selecione",
  required = false,
  isValid = false,
}: SelectFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const insets = useSafeAreaInsets();

  const selected = options.find((option) => option.value === value);
  const selectedIndex = selected ? options.indexOf(selected) : -1;

  function handleOpen() {
    Keyboard.dismiss();
    setIsOpen(true);
  }

  function handleSelect(option: SelectOption) {
    onChange(option.value);
    setIsOpen(false);
  }

  return (
    <View style={inputStyles.container}>
      <Text style={inputStyles.label}>
        {label}
        {required && <Text style={inputStyles.required}> *</Text>}
      </Text>

      <Pressable
        style={[
          inputStyles.input_wrapper,
          isOpen && inputStyles.input_wrapper_focused,
          isValid && !isOpen && inputStyles.input_wrapper_valid,
        ]}
        onPress={handleOpen}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${selected ? selected.label : placeholder}`}
      >
        <Text
          style={[styles.value, !selected && styles.placeholder]}
          numberOfLines={1}
        >
          {selected ? selected.label : placeholder}
        </Text>

        <Feather
          name="chevron-down"
          size={16}
          color={isOpen ? colors.primary : colors.description}
        />
      </Pressable>

      <Modal
        visible={isOpen}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setIsOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setIsOpen(false)} />

        <View style={[styles.sheet, { paddingBottom: insets.bottom }]}>
          <View style={styles.handle} />

          <Text style={styles.sheet_title}>{sheetTitle}</Text>

          <FlatList
            data={options}
            keyExtractor={(item) => item.value}
            initialScrollIndex={selectedIndex > 0 ? selectedIndex : undefined}
            getItemLayout={(_, index) => ({
              length: OPTION_HEIGHT,
              offset: OPTION_HEIGHT * index,
              index,
            })}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const isSelected = item.value === value;

              return (
                <Pressable
                  style={({ pressed }) => [
                    styles.option,
                    pressed && styles.option_pressed,
                    isSelected && styles.option_selected,
                  ]}
                  onPress={() => handleSelect(item)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                >
                  <Text
                    style={[
                      styles.option_label,
                      isSelected && styles.option_label_selected,
                    ]}
                  >
                    {item.label}
                    {item.description ? (
                      <Text style={styles.option_description}>
                        {` - ${item.description}`}
                      </Text>
                    ) : null}
                  </Text>

                  {isSelected && (
                    <Feather name="check" size={18} color={colors.primary} />
                  )}
                </Pressable>
              );
            }}
          />
        </View>
      </Modal>
    </View>
  );
}
