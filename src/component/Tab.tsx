import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';

type TabProps = {
  title: string;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
};

const Tab: React.FC<TabProps> = ({
  title,
  selected = false,
  onPress,
  style,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.tab,
        selected ? styles.activeTab : styles.inactiveTab,
        style,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.tabText,
          selected ? styles.activeText : styles.inactiveText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};
export default Tab;

const styles = StyleSheet.create({
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#eee',
    borderRadius: 20,
    marginRight: 8,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  activeTab: {
    backgroundColor: '#f76476',
  },
  inactiveTab: {
    backgroundColor: '#3e3e3e',
  },
  activeText: {
    color: '#444',
  },
  inactiveText: {
    color: '#fff',
  },
});
