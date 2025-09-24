import * as React from 'react';
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface DocumentListScreenProps {
  navigation: any;
  route: any;
}

const DocumentListScreen: React.FC<DocumentListScreenProps> = ({ navigation, route }) => {
  const [documents, setDocuments] = useState([]);
  const qrData = route.params?.qrData;

  useEffect(() => {
    // Mock documents based on QR data
    const mockDocuments = [
      {
        id: '1',
        name: 'User Manual.pdf',
        size: '2.3 MB',
        date: '2024-03-15',
        type: 'PDF',
        qrRelated: qrData && qrData.includes('manual'),
      },
      {
        id: '2',
        name: 'Product Specifications.pdf',
        size: '1.8 MB',
        date: '2024-03-10',
        type: 'PDF',
        qrRelated: qrData && qrData.includes('spec'),
      },
      {
        id: '3',
        name: 'Installation Guide.pdf',
        size: '3.1 MB',
        date: '2024-03-08',
        type: 'PDF',
        qrRelated: qrData && qrData.includes('install'),
      },
      {
        id: '4',
        name: 'Warranty Information.pdf',
        size: '0.9 MB',
        date: '2024-03-05',
        type: 'PDF',
        qrRelated: qrData && qrData.includes('warranty'),
      },
      {
        id: '5',
        name: 'Quick Start Guide.pdf',
        size: '1.2 MB',
        date: '2024-03-01',
        type: 'PDF',
        qrRelated: qrData && qrData.includes('quick'),
      },
    ];

    // Filter documents based on QR data if available
    if (qrData) {
      const filteredDocs = mockDocuments.filter(doc => doc.qrRelated);
      setDocuments(filteredDocs.length > 0 ? filteredDocs : mockDocuments);
    } else {
      setDocuments(mockDocuments);
    }
  }, [qrData]);

  const renderDocument = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.documentItem,
        item.qrRelated && styles.highlightedItem
      ]}
      onPress={() => navigation.navigate('PDFViewer', { document: item })}
    >
      <View style={styles.documentIcon}>
        <Icon name="picture-as-pdf" size={40} color="#F44336" />
      </View>
      <View style={styles.documentInfo}>
        <Text style={styles.documentName}>{item.name}</Text>
        <Text style={styles.documentDetails}>
          {item.size} • {item.date}
        </Text>
        {item.qrRelated && (
          <Text style={styles.qrRelatedText}>📱 Related to QR scan</Text>
        )}
      </View>
      <Icon name="chevron-right" size={24} color="#666" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {qrData && (
          <View style={styles.qrDataContainer}>
            <Text style={styles.qrDataLabel}>Scanned QR Code:</Text>
            <Text style={styles.qrDataText}>{qrData}</Text>
          </View>
        )}
      </View>

      <FlatList
        data={documents}
        renderItem={renderDocument}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {documents.length === 0 && (
        <View style={styles.emptyState}>
          <Icon name="folder-open" size={80} color="#ccc" />
          <Text style={styles.emptyText}>No documents found</Text>
          <Text style={styles.emptySubtext}>
            Scan a QR code or add documents to get started
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  qrDataContainer: {
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  qrDataLabel: {
    fontSize: 12,
    color: '#1976D2',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  qrDataText: {
    fontSize: 14,
    color: '#333',
  },
  listContainer: {
    padding: 16,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  highlightedItem: {
    backgroundColor: '#FFF3E0',
    borderWidth: 2,
    borderColor: '#FF9800',
  },
  documentIcon: {
    marginRight: 16,
  },
  documentInfo: {
    flex: 1,
  },
  documentName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  documentDetails: {
    fontSize: 14,
    color: '#666',
  },
  qrRelatedText: {
    fontSize: 12,
    color: '#FF9800',
    fontWeight: 'bold',
    marginTop: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    marginTop: 16,
    fontWeight: 'bold',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
    marginTop: 8,
  },
});

export default DocumentListScreen;