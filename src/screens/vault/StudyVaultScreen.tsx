import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert, Image } from 'react-native';
import { Text, Card, FAB, Chip, Searchbar, Portal, Modal } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface StudyFile {
  id: string;
  name: string;
  type: 'pdf' | 'image' | 'video' | 'note';
  subject: string;
  uri?: string;
  size?: string;
  date: string;
}

export default function StudyVaultScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [files, setFiles] = useState<StudyFile[]>([]);
  const [fabOpen, setFabOpen] = useState(false);
  const [uploadModalVisible, setUploadModalVisible] = useState(false);

  const subjects = ['All', 'Math', 'Science', 'History', 'English', 'Physics'];

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    try {
      const saved = await AsyncStorage.getItem('studyVaultFiles');
      if (saved) {
        setFiles(JSON.parse(saved));
      } else {
        // Sample data
        setFiles([
          {
            id: '1',
            name: 'Algebra Notes Chapter 5',
            type: 'pdf',
            subject: 'Math',
            size: '2.4 MB',
            date: 'Oct 5, 2025',
          },
          {
            id: '2',
            name: 'Physics Formulas',
            type: 'image',
            subject: 'Physics',
            size: '1.2 MB',
            date: 'Oct 4, 2025',
          },
        ]);
      }
    } catch (error) {
      console.error('Failed to load files:', error);
    }
  };

  const saveFiles = async (newFiles: StudyFile[]) => {
    try {
      await AsyncStorage.setItem('studyVaultFiles', JSON.stringify(newFiles));
      setFiles(newFiles);
    } catch (error) {
      console.error('Failed to save files:', error);
    }
  };

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*', 'video/*'],
        copyToCacheDirectory: true,
      });

      if (result.canceled === false && result.assets && result.assets[0]) {
        const asset = result.assets[0];
        const newFile: StudyFile = {
          id: Date.now().toString(),
          name: asset.name,
          type: asset.mimeType?.includes('pdf') ? 'pdf' : 
                asset.mimeType?.includes('image') ? 'image' : 'video',
          subject: selectedSubject === 'All' ? 'General' : selectedSubject,
          uri: asset.uri,
          size: `${(asset.size! / 1024 / 1024).toFixed(2)} MB`,
          date: new Date().toLocaleDateString(),
        };

        const updatedFiles = [newFile, ...files];
        saveFiles(updatedFiles);
        Alert.alert('Success', 'File uploaded successfully! 🎉');
        setUploadModalVisible(false);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick document');
    }
  };

  const pickImage = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (!permission.granted) {
        Alert.alert('Permission Required', 'Please grant photo library access');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.8,
        allowsEditing: true,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        const newFile: StudyFile = {
          id: Date.now().toString(),
          name: `Image_${Date.now()}.jpg`,
          type: 'image',
          subject: selectedSubject === 'All' ? 'General' : selectedSubject,
          uri: asset.uri,
          size: `${(asset.fileSize! / 1024 / 1024).toFixed(2)} MB`,
          date: new Date().toLocaleDateString(),
        };

        const updatedFiles = [newFile, ...files];
        saveFiles(updatedFiles);
        Alert.alert('Success', 'Image uploaded successfully! 📸');
        setUploadModalVisible(false);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const takePhoto = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      
      if (!permission.granted) {
        Alert.alert('Permission Required', 'Please grant camera access');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        quality: 0.8,
        allowsEditing: true,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        const newFile: StudyFile = {
          id: Date.now().toString(),
          name: `Photo_${Date.now()}.jpg`,
          type: 'image',
          subject: selectedSubject === 'All' ? 'General' : selectedSubject,
          uri: asset.uri,
          size: `${(asset.fileSize! / 1024 / 1024).toFixed(2)} MB`,
          date: new Date().toLocaleDateString(),
        };

        const updatedFiles = [newFile, ...files];
        saveFiles(updatedFiles);
        Alert.alert('Success', 'Photo captured successfully! 📷');
        setUploadModalVisible(false);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  const deleteFile = (id: string) => {
    Alert.alert(
      'Delete File',
      'Are you sure you want to delete this file?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedFiles = files.filter(f => f.id !== id);
            saveFiles(updatedFiles);
            Alert.alert('Deleted', 'File removed from vault');
          },
        },
      ]
    );
  };

  const filteredFiles = files.filter((file) => {
    const matchesSubject = selectedSubject === 'All' || file.subject === selectedSubject;
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return 'file-pdf-box';
      case 'image':
        return 'image';
      case 'video':
        return 'video';
      default:
        return 'file-document';
    }
  };

  const getFileColor = (type: string) => {
    switch (type) {
      case 'pdf':
        return '#EF4444';
      case 'image':
        return '#10B981';
      case 'video':
        return '#6366F1';
      default:
        return '#64748B';
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#6366F1', '#8B5CF6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Study Vault 📚</Text>
        <Text style={styles.headerSubtitle}>{files.length} files stored</Text>
      </LinearGradient>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search files..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          iconColor="#6366F1"
        />
      </View>

      {/* Subject Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterContent}
      >
        {subjects.map((subject) => (
          <Chip
            key={subject}
            mode={selectedSubject === subject ? 'flat' : 'outlined'}
            selected={selectedSubject === subject}
            onPress={() => setSelectedSubject(subject)}
            style={[
              styles.filterChip,
              selectedSubject === subject && styles.filterChipActive,
            ]}
            textStyle={styles.filterChipText}
          >
            {subject}
          </Chip>
        ))}
      </ScrollView>

      {/* Files List */}
      <ScrollView style={styles.content}>
        {filteredFiles.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Card.Content style={styles.emptyContent}>
              <Icon name="folder-open" size={64} color="#64748B" />
              <Text style={styles.emptyText}>No files yet</Text>
              <Text style={styles.emptySubtext}>
                Tap the + button to upload your study materials
              </Text>
            </Card.Content>
          </Card>
        ) : (
          filteredFiles.map((file) => (
            <Card key={file.id} style={styles.fileCard}>
              <Card.Content>
                <View style={styles.fileRow}>
                  <View style={[styles.fileIcon, { backgroundColor: getFileColor(file.type) }]}>
                    <Icon name={getFileIcon(file.type)} size={28} color="#FFFFFF" />
                  </View>
                  <View style={styles.fileInfo}>
                    <Text style={styles.fileName}>{file.name}</Text>
                    <View style={styles.fileMeta}>
                      <Icon name="book-open-variant" size={14} color="#94A3B8" />
                      <Text style={styles.fileMetaText}>{file.subject}</Text>
                      <Text style={styles.fileMetaText}>•</Text>
                      <Text style={styles.fileMetaText}>{file.size}</Text>
                      <Text style={styles.fileMetaText}>•</Text>
                      <Text style={styles.fileMetaText}>{file.date}</Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    onPress={() => deleteFile(file.id)}
                    style={styles.deleteButton}
                  >
                    <Icon name="delete" size={20} color="#EF4444" />
                  </TouchableOpacity>
                </View>
                {file.uri && file.type === 'image' && (
                  <Image source={{ uri: file.uri }} style={styles.thumbnail} />
                )}
              </Card.Content>
            </Card>
          ))
        )}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Upload Modal */}
      <Portal>
        <Modal
          visible={uploadModalVisible}
          onDismiss={() => setUploadModalVisible(false)}
          contentContainerStyle={styles.modalContent}
        >
          <Text style={styles.modalTitle}>Upload File</Text>
          <Text style={styles.modalSubtitle}>Choose upload method</Text>
          
          <TouchableOpacity style={styles.uploadOption} onPress={pickDocument}>
            <Icon name="file-upload" size={24} color="#6366F1" />
            <View style={styles.uploadOptionText}>
              <Text style={styles.uploadOptionTitle}>Choose File</Text>
              <Text style={styles.uploadOptionSubtitle}>PDF, Images, Videos</Text>
            </View>
            <Icon name="chevron-right" size={24} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.uploadOption} onPress={takePhoto}>
            <Icon name="camera" size={24} color="#10B981" />
            <View style={styles.uploadOptionText}>
              <Text style={styles.uploadOptionTitle}>Take Photo</Text>
              <Text style={styles.uploadOptionSubtitle}>Capture notes or whiteboard</Text>
            </View>
            <Icon name="chevron-right" size={24} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.uploadOption} onPress={pickImage}>
            <Icon name="image" size={24} color="#8B5CF6" />
            <View style={styles.uploadOptionText}>
              <Text style={styles.uploadOptionTitle}>Photo Library</Text>
              <Text style={styles.uploadOptionSubtitle}>Choose from gallery</Text>
            </View>
            <Icon name="chevron-right" size={24} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => setUploadModalVisible(false)}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </Modal>
      </Portal>

      {/* FAB */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => setUploadModalVisible(true)}
        color="#FFFFFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    padding: 24,
    paddingTop: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  searchContainer: {
    padding: 16,
  },
  searchBar: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
  },
  filterScroll: {
    marginBottom: 16,
  },
  filterContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterChip: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
  },
  filterChipActive: {
    backgroundColor: '#6366F1',
  },
  filterChipText: {
    color: '#F1F5F9',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  emptyCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  emptyContent: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#94A3B8',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
    textAlign: 'center',
  },
  fileCard: {
    backgroundColor: '#1E293B',
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fileIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  fileInfo: {
    flex: 1,
  },
  fileName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F1F5F9',
    marginBottom: 4,
  },
  fileMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  fileMetaText: {
    fontSize: 12,
    color: '#94A3B8',
  },
  deleteButton: {
    padding: 8,
  },
  thumbnail: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginTop: 12,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: '#6366F1',
  },
  modalContent: {
    backgroundColor: '#1E293B',
    margin: 20,
    borderRadius: 20,
    padding: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 24,
  },
  uploadOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#0F172A',
    borderRadius: 12,
    marginBottom: 12,
  },
  uploadOptionText: {
    flex: 1,
    marginLeft: 12,
  },
  uploadOptionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F1F5F9',
  },
  uploadOptionSubtitle: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 2,
  },
  cancelButton: {
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#EF4444',
  },
});
