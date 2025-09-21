import React from 'react';
import { Text, View, StyleSheet, Image, ScrollView } from 'react-native';

// The code below will display my BioSketch @ UC, and it's amazing!!!!!

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>
          WELCOME TO THE UNIVERSITY of the CUMBERLANDS{'\n'}
          Course ID: MSCS 533
        </Text>
      </View>
      
      <View style={styles.bioContainer}>
        <View style={styles.imageContainer}>
          <Image
            source={require('./headphoto.jpg')}
            style={styles.profileImage}
          />
        </View>
        
        <View style={styles.bioTextContainer}>
          <Text style={styles.bioTitle}>Mr. Roshan Gautam</Text>
          <Text style={styles.bioSubtitle}>
            Masters Student & Software Developer at UC specializing in AI and Neural Networks
          </Text>
          
          <Text style={styles.bioDescription}>
            I am Roshan Gautam, currently pursuing my Master of Science in Computer Science at the University of the Cumberlands. As a dedicated software developer with a passion for cutting-edge technology, I am deeply focused on the fields of Artificial Intelligence and Neural Networks.
            {'\n\n'}
            My academic journey at UC has provided me with a solid foundation in advanced computer science concepts, particularly in artificial intelligence applications. As a software developer, I bring practical industry experience to complement my theoretical knowledge, allowing me to bridge the gap between academic learning and real-world implementation.
            {'\n\n'}
            My primary research interests lie in AI and Neural Networks, where I explore innovative approaches to machine learning algorithms and their applications in solving complex computational problems. Through my coursework in MSCS 533 - Advanced Artificial Intelligence, I am expanding my understanding of sophisticated AI methodologies and their practical implementations.
            {'\n\n'}
            I am committed to advancing my expertise in computer science while contributing to the vibrant academic community at the University of the Cumberlands. My goal is to leverage my software development background and AI specialization to make meaningful contributions to the field of computer science.
          </Text>
        </View>
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          University of the Cumberlands{'\n'}
          Master of Science in Computer Science{'\n'}
          MSCS 533 - Advanced Artificial Intelligence
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e60026', // UC red color as specified
  },
  header: {
    backgroundColor: '#e60026',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    lineHeight: 24,
  },
  bioContainer: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginVertical: 20,
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
    width: 150,
    height: 200,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e60026',
  },
  bioTextContainer: {
    alignItems: 'center',
  },
  bioTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  bioSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 15,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  bioDescription: {
    fontSize: 14,
    color: '#444',
    lineHeight: 20,
    textAlign: 'justify',
    paddingHorizontal: 10,
  },
  footer: {
    backgroundColor: 'rgba(0,0,0,0.1)',
    padding: 20,
    marginTop: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: 'white',
    textAlign: 'center',
    lineHeight: 18,
  },
});