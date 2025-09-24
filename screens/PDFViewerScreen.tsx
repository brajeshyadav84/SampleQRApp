import * as React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface PDFViewerScreenProps {
  route: any;
}

const PDFViewerScreen: React.FC<PDFViewerScreenProps> = ({ route }) => {
  const { document } = route.params;
  const [currentPage, setCurrentPage] = React.useState(1);
  const totalPages = 5; // Mock total pages

  const handleDownload = () => {
    Alert.alert(
      'Download',
      `Download ${document.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Download', onPress: () => {
          Alert.alert('Success', 'Document downloaded successfully!');
        }},
      ]
    );
  };

  const handleShare = () => {
    Alert.alert('Share', 'Sharing functionality would be implemented here');
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.toolbar}>
        <TouchableOpacity style={styles.toolbarButton} onPress={handleShare}>
          <Icon name="share" size={24} color="#2196F3" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolbarButton} onPress={handleDownload}>
          <Icon name="download" size={24} color="#2196F3" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.pdfContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.pdfPage}>
          <Text style={styles.pdfTitle}>{document.name}</Text>
          <Text style={styles.pdfContent}>
            {`This is a mock PDF viewer showing page ${currentPage} of ${totalPages}.

In a real implementation, you would use libraries like:
• react-native-pdf
• react-native-pdf-lib
• rn-pdf-reader-js

Document Information:
• Name: ${document.name}
• Size: ${document.size}
• Date: ${document.date}
• Type: ${document.type}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.

Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.`}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.pageNavigation}>
        <TouchableOpacity
          style={[styles.navButton, currentPage === 1 && styles.disabledButton]}
          onPress={prevPage}
          disabled={currentPage === 1}
        >
          <Icon name="chevron-left" size={24} color={currentPage === 1 ? "#ccc" : "#2196F3"} />
          <Text style={[styles.navButtonText, currentPage === 1 && styles.disabledText]}>
            Previous
          </Text>
        </TouchableOpacity>

        <Text style={styles.pageInfo}>
          {currentPage} / {totalPages}
        </Text>

        <TouchableOpacity
          style={[styles.navButton, currentPage === totalPages && styles.disabledButton]}
          onPress={nextPage}
          disabled={currentPage === totalPages}
        >
          <Text style={[styles.navButtonText, currentPage === totalPages && styles.disabledText]}>
            Next
          </Text>
          <Icon name="chevron-right" size={24} color={currentPage === totalPages ? "#ccc" : "#2196F3"} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  toolbarButton: {
    marginLeft: 16,
    padding: 8,
  },
  pdfContainer: {
    flex: 1,
  },
  pdfPage: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  pdfTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  pdfContent: {
    fontSize: 14,
    lineHeight: 22,
    color: '#333',
    textAlign: 'justify',
  },
  pageNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  disabledButton: {
    opacity: 0.5,
  },
  navButtonText: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: '500',
  },
  disabledText: {
    color: '#ccc',
  },
  pageInfo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default PDFViewerScreen;