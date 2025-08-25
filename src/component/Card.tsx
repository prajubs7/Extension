import React, { useEffect } from 'react';
import {
  Image,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Tab from './Tab';
import { useAppDispatch } from '../hooks/redux';
import { removeCard, toggleStatus } from '../store/slice/card.slice';

type CardProps = {
  item: any;
};

const Card: React.FC<CardProps> = ({ item }) => {
  const dispatch = useAppDispatch();
  //const {cards, filter} = useAppSelector(state => state.card);
  useEffect(() =>  {
    console.log('Card Item:', item);
  },[item]);
  

  return (
    <View key={item.id} style={styles.card}>
      <View style={styles.content}>
        <View style={styles.icon}>
          <Image
            style={styles.iconImage}
            source={require('../assets/icon-moon.svg')}
          />
        </View>
        <View style={styles.info}>
          <Text style={styles.title}>{item.title}</Text>
          <Text
            style={styles.description}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {item.description}
          </Text>
        </View>
      </View>
      <View style={styles.actionRow}>
        <TouchableOpacity>
          <Tab title="Remove" selected = {item.status} onPress={() => dispatch(removeCard(Number(item.id)))}/>
        </TouchableOpacity>

        <Switch
          value={item.status}
          onValueChange={() => {
            dispatch(toggleStatus({ id: String(item.id) }));
          }}
        />
      </View>
    </View>
  );
};

export default Card;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#666',
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  icon: {
    padding: 8,
    backgroundColor: 'red',
    borderRadius: 4,
    height: 70,
    width: '20%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  content: {
    gap: 8,
    flexDirection: 'row',
  },
  info: {
    paddingHorizontal: 8,
    width: '70%',
  },
  description: {
    fontSize: 16,
    color: '#333',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  cardContainer: {
    gap: 16,
    marginVertical: 10,
  },
  iconImage: {
    height: 20,
    width: 20,
  },
});
