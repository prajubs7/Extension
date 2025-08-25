/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { useAppDispatch, useAppSelector } from '../hooks/redux';

import Card from '../component/Card';
import Tab from '../component/Tab';
import { setFilter } from '../store/slice/card.slice';

export function Home() {
  const dispatch = useAppDispatch();
  const { cards, filter } = useAppSelector(state => state.card);

  const filteredCards = cards.filter(card => {
    if (filter === 'active') return card.status === true;
    if (filter === 'inactive') return card.status === false;
    return true; // all
  });
 

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>Extensions</Text>
          <View style={{ padding: 8 }}>
            <Icon name="settings" size={24} color="#fff" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Extension List</Text>
        </View>

        <View style={styles.tabsContainer}>
         <Tab title="All" selected={filter === 'all'} onPress={() => dispatch(setFilter('all'))} />
          <Tab title="Active" selected={filter === 'active'} onPress={() => dispatch(setFilter('active'))} />
          <Tab title="Inactive" selected={filter === 'inactive'} onPress={() => dispatch(setFilter('inactive'))} />
        </View>

        <View style={styles.cardContainer}>
        {filteredCards.map(item => (
            <Card key={item.id} item={{ ...item, id: Number(item.id) }} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerContainer: {
    backgroundColor: '#666',
    borderColor: '#000',
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    padding: 8,
  },
  icon: {
    padding: 8,
    backgroundColor: 'red',
    borderRadius: 4,
    height: 70,
    width: '20%',
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 30,
    fontWeight: '600',
    color: '#fff',
    alignSelf: 'center',
  },
  tabsContainer: {
    flexDirection: 'row',
    marginTop: 16,
  },
  card: {
    backgroundColor: '#fff',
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
    color: '#666',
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
});
