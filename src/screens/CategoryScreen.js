import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image,
  Dimensions,
  SafeAreaView
} from 'react-native';
import Header from '../components/Header'
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const CategoryScreen = ({ route, navigation }) => {

    const renderCategory = ({ item }) => {
      return(
        <TouchableOpacity 
            style={styles.categoryCard} 
            onPress={() => navigation.navigate('Detailed', { category: item, title: route.params.category.category })}
        >
            <View style={styles.info}>
            <Text style={styles.categoryTitle}>
                {item.title}
            </Text>
            <Text 
            numberOfLines={2} ellipsizeMode="tail"
            style={styles.categoryText}>
                {item.content}
            </Text>
            </View>
        </TouchableOpacity>
      )
    };

    return (
      <LinearGradient
      colors={['#bc6b00', '#866407', '#d66a07', '#342806']}
      style={{flex: 1, }}
    > 
      <SafeAreaView style={{flex: 1, }}>
        <Header title={route.params.category.category} />
       <View  style={styles.container}>
            <FlatList
                data={route.params.category.data}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderCategory}
                numColumns={1} 
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false} 
                showsHorizontalScrollIndicator={false} 
            />
       </View>
          </SafeAreaView>
        </LinearGradient>
   
    );
};

const styles = StyleSheet.create({  
    container: {
        flex: 1,
        paddingHorizontal: 20,
        alignItems: 'center',
    },
    listContainer: {
      paddingVertical: 20,
      gap: 20,
    },
    categoryCard: {
      flex: 1, 
      flexDirection: 'row',
      width: 380,
      padding: 15,
      borderWidth: 1,
      borderColor: '#4B576B',
      borderRadius: 20,
      backgroundColor: '#0000006F', 
    },
    info: {
      width: width,
      flex: 1, 
      justifyContent: 'center',
    },  
    categoryTitle: { 
      fontSize: 20,
      color: '#fae09e',
      marginTop: 10,
      flexShrink: 1,
  },  
    categoryText: { 
        fontSize: 16,
        color: '#f1b421', 
        marginTop: 10,
        flexShrink: 1,
    },

});

export default CategoryScreen;
