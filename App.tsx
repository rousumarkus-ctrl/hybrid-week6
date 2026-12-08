import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [barcode, setBarcode] = useState<string>("")
  const [permission, requestPermission] = useCameraPermissions();
  
  
    if (!permission){
      return <View></View>
    }
    if(!permission.granted){
      return (
        <View style={styles.container}>
          <Text>Camera permission required</Text>
          <Button onPress={requestPermission} title='grant permission'></Button>
        </View>
      )
    }
    return (
    <View style={styles.container}>
      <CameraView style={styles.camera} onBarcodeScanned={(r)=>setBarcode(r.data)}></CameraView>
      
      {barcode&&
      <View style={styles.barcodeContainer}>
        <Text style={styles.text}>Barcode: {barcode}</Text>
        </View>}
    </View>
    );
    
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  camera: {
    flex: 1,
  },
  barcodeContainer: {
    alignItems:'center',
    justifyContent:'center',
    position: 'absolute',
    bottom: 64,
    width:"100%",
  },
  text: {
    padding:10,
    backgroundColor:"black",
    color:"white"
  }
});
