import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
  flex: 1,
  justifyContent: 'flex-start',
  alignItems: 'center',
  backgroundColor: '#F5F7FA',
},

  btn: { backgroundColor:'#EEE', padding:12, borderRadius:8, },
  btnText: { fontSize:16, color:'#333' },

  text20: { //เปิด text ขนาด20
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
    color: '#333',
  }, //ปิด text

  text16: { //เปิด text ขนาด16
    fontSize: 16,
    color: '#333',
    marginTop: 5,
    fontWeight:'bold',
  },

  headerText: { //เปิด headerText ขนาด26 ตัวชมพู
  fontWeight: 'bold',
  fontSize: 26,
  backgroundColor: '',
  color :'#333'
  }, //ปิด headerText

  container2: { //เปิด container ตรงกลาง อยู่ตรงกลาง
    flex: 1,
    backgroundColor: '#F5F7FA',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 1,
  },

  card: { //เปิดการ์ด
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    width: '100%',
    maxWidth: 350,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },

  avatar: { //กรอบรูปภาพ
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 4,
    borderColor: '#F5276C',
  },
  logo: {
    height: 100,
    width: 100,
    borderRadius:10,
    
  },
  
  logomenu: {
    height: 40,
    width: 40,
  },
  scrollWrap:{
    backgroundColor: '#fff',
    borderRadius:12,
  },
  scrollContent:{
    flexDirection:'row',
    alignItems:'center',
    padding:12,
    gap:10,
  },

  row: {
  flexDirection: 'row',   
  justifyContent: 'space-around',
  alignItems: 'center',
  width: '100%',
  marginTop: 20
},

headerTitle: {
  fontSize: 28,
  fontWeight: 'bold',
  color: '#333',
  textAlign: 'center',
},

subtitle: {
  fontSize: 14,
  color: '#666',
  marginTop: 5,
  textAlign: 'center',
},

button: {
  backgroundColor: '#4F46E5',
  paddingVertical: 12,
  paddingHorizontal: 20,
  borderRadius: 12,
  marginTop: 15,
  alignItems: 'center',
},

buttonText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: 'bold',
},

background: {
  flex: 1,
  width: '100%',
  height: '100%',
},

overlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.4)', // ทำให้พื้นหลังมืดนิด ๆ อ่านง่าย
  justifyContent: 'center',
  alignItems: 'center',
  padding: 20,
},
profileContainer: {
  flex: 1,
  backgroundColor: '#F5F7FA',
  justifyContent: 'center',
  alignItems: 'center',
  padding: 20,
},

name: {
  fontSize: 18,
  fontWeight: 'bold',
  marginTop: 10,
  color: '#333',
},

overlayLight: {
  flex: 1,
  backgroundColor: 'rgba(255,255,255,0.2)',
  paddingTop: 60,
},

detailHeader: {
  alignItems: 'center',
  marginBottom: 30,
},

detailTitle: {
  fontSize: 30,
  fontWeight: 'bold',
  color: '#fff',
},

detailSubtitle: {
  fontSize: 16,
  color: '#eee',
  marginTop: 5,
},

iotCard: {
  backgroundColor: '#fff',
  width: 220,
  borderRadius: 20,
  padding: 15,
  marginHorizontal: 10,
  alignItems: 'center',

  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.15,
  shadowRadius: 8,
  elevation: 5,
},

iotImage: {
  width: 180,
  height: 140,
  borderRadius: 15,
  resizeMode: 'cover',
},

iotText: {
  fontSize: 18,
  fontWeight: 'bold',
  marginTop: 12,
  color: '#333',
},
centerCard: {
  backgroundColor: '#FFFFFF',
  borderRadius: 20,
  padding: 25,
  alignItems: 'center',

  width: '90%',
  maxWidth: 350,

  alignSelf: 'center', // 🔥 ทำให้อยู่กลางแนวนอน
  marginTop: 40,

  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.1,
  shadowRadius: 10,
  elevation: 5,
},

soundButton: {
  backgroundColor: '#4F46E5',
  paddingVertical: 12,
  paddingHorizontal: 20,
  borderRadius: 12,
  marginTop: 15,
},
overlayDark: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.45)',
},

profileScroll: {
  alignItems: 'center',
  paddingVertical: 40,
},

profileTitle: {
  fontSize: 30,
  fontWeight: 'bold',
  color: '#fff',
  marginBottom: 25,
},

profileCard: {
  backgroundColor: 'rgba(255,255,255,0.95)',
  width: '90%',
  maxWidth: 340,

  borderRadius: 25,
  padding: 25,

  alignItems: 'center',
  marginBottom: 25,

  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.2,
  shadowRadius: 8,
  elevation: 6,
},

profileImage: {
  width: 140,
  height: 140,
  borderRadius: 70,
  marginBottom: 15,

  borderWidth: 4,
  borderColor: '#4F46E5',
},

profileText: {
  fontSize: 16,
  color: '#444',
  marginTop: 5,
},
});
export default styles;
