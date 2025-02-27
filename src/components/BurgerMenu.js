import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';
import NewGame from '../../assets/icons/NewGame';
import History from '../../assets/icons/History';
import Settings from '../../assets/icons/Settings';
import Rules from '../../assets/icons/Rules';
import Burger from '../../assets/icons/Burger';
import Close from '../../assets/icons/Close';
import { useFont } from '../context/FontProvider';

const BurgerMenu = ({ navigation }) => {
  const { regular, bold } = useFont();
  const [menuVisible, setMenuVisible] = useState(false);
  const slideAnim = React.useRef(new Animated.Value(-250)).current;

  const toggleMenu = () => {
    if (menuVisible) {
      Animated.timing(slideAnim, {
        toValue: -250,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setMenuVisible(false));
    } else {
      Animated.timing(slideAnim, {
        toValue: -20,
        duration: 350,
        useNativeDriver: true,
      }).start(() => setMenuVisible(true));
    }
  };

  return (
    <>
      <TouchableOpacity style={styles.burgerButton} onPress={toggleMenu}>
        {!menuVisible ? <Burger /> : <Close />}
      </TouchableOpacity>

      {menuVisible && (
        <TouchableOpacity style={styles.overlay} onPress={toggleMenu} />
      )}

      <Animated.View
        style={[
          styles.drawer,
          { transform: [{ translateX: slideAnim }] },
        ]}
      >
        <View
          style={styles.drawerBackground}
        >
          <View style={styles.menuWrapper}>
            <TouchableOpacity 
            onPress={() => navigation.navigate('Quiz')}
            style={styles.menuItem}> 
              <NewGame />
              <Text style={[styles.menuItemText, { fontFamily: regular }]}>Quiz game</Text>
            </TouchableOpacity>
            <TouchableOpacity 
            onPress={() => navigation.navigate('History')}
            style={styles.menuItem}>
              <History /> 
              <Text style={[styles.menuItemText, { fontFamily: regular }]}>History</Text>
            </TouchableOpacity>
            <TouchableOpacity 
            onPress={() => navigation.navigate('Profile')}
            style={styles.menuItem}
            >
              <Settings />
              <Text style={[styles.menuItemText, { fontFamily: regular }]}>Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('About')}
              style={styles.menuItem}
            >
              <Rules />
              <Text style={[styles.menuItemText, { fontFamily: regular }]}>Privacy Policy</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </>
  );
};

export default BurgerMenu;

const styles = StyleSheet.create({
  burgerButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    zIndex: 100,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(1, 1, 0, 0.82)',
    zIndex: 25,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: 250,
    zIndex: 26,
    elevation: 5,
  },
  drawerBackground: {
    flex: 1,
    padding: 20,
  },
  menuWrapper: {
    marginTop: 100,
    gap: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 20,
    paddingVertical: 10,
  },
  menuItemText: {
    fontSize: 20,
    color: '#fff',
    marginLeft: 10,
  },
});
