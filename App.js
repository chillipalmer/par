import React,{useEffect,useRef,useState} from 'react';
import {AppState,ActivityIndicator,View,StatusBar} from 'react-native';
import {SafeAreaProvider,SafeAreaView} from 'react-native-safe-area-context';
import {WebView} from 'react-native-webview';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import * as Haptics from 'expo-haptics';
import * as Notifications from 'expo-notifications';
import html from './web';
Notifications.setNotificationHandler({handleNotification:async()=>({shouldShowBanner:true,shouldShowList:true,shouldPlaySound:false,shouldSetBadge:false})});
export default function App(){
 const web=useRef(null),busy=useRef(false);const [source,setSource]=useState(null);
 const inject=(code)=>web.current?.injectJavaScript(code+';true;');
 useEffect(()=>{let alive=true;(async()=>{let saved={};try{saved=JSON.parse(await AsyncStorage.getItem('par-state')||'{}')}catch{}if(alive)setSource({html:html.replace('<script>', '<script>try{const saved='+JSON.stringify(saved).replace(/</g,'\\u003c')+';for(const [k,v] of Object.entries(saved))localStorage.setItem(k,JSON.stringify(v))}catch{};</script><script>'),baseUrl:'https://localhost/'})})();const sub=AppState.addEventListener('change',s=>{if(s==='active')inject('window.parResume?.()')});return()=>{alive=false;sub.remove()}},[]);
 const store=useRef(Promise.resolve());
 async function message(e){let m;try{m=JSON.parse(e.nativeEvent.data)}catch{return}
 if(m.type==='save'&&typeof m.key==='string'&&m.key.startsWith('par')){store.current=store.current.catch(()=>{}).then(async()=>{const state=JSON.parse(await AsyncStorage.getItem('par-state')||'{}');state[m.key]=m.value;await AsyncStorage.setItem('par-state',JSON.stringify(state))});return}
 if(m.type==='locate'&&!busy.current){busy.current=true;let result=null;try{const perm=await Location.requestForegroundPermissionsAsync();if(perm.granted){const pos=await Location.getCurrentPositionAsync({accuracy:Location.Accuracy.Balanced});const [place]=await Location.reverseGeocodeAsync(pos.coords);if(place?.isoCountryCode)result={countryCode:place.isoCountryCode,countryName:place.country||place.isoCountryCode}}}catch{}finally{busy.current=false;inject('window.parCountry('+JSON.stringify(result)+')')}return}
 if(m.type==='alert'){try{await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);const p=await Notifications.requestPermissionsAsync();if(p.granted)await Notifications.scheduleNotificationAsync({content:{title:'Par rate alert',body:String(m.message)},trigger:null})}catch{} }
 if(m.type==='haptic')Haptics.selectionAsync().catch(()=>{});
 }
 return <SafeAreaProvider><SafeAreaView style={{flex:1,backgroundColor:'#203323'}}><StatusBar barStyle="light-content"/>{source?<WebView ref={web} source={source} onMessage={message} originWhitelist={['https://localhost','about:blank']} onShouldStartLoadWithRequest={r=>r.url.startsWith('https://localhost')||r.url==='about:blank'} javaScriptEnabled domStorageEnabled injectedJavaScript="document.addEventListener('click',e=>{if(e.target.closest('button'))window.ReactNativeWebView.postMessage(JSON.stringify({type:'haptic'}))});true;"/>:<View style={{flex:1,justifyContent:'center'}}><ActivityIndicator color="#c9f49c"/></View>}</SafeAreaView></SafeAreaProvider>
}
