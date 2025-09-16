import { Capacitor } from '@capacitor/core'
import { App } from '@capacitor/app'
import { Device } from '@capacitor/device'
import { PushNotifications } from '@capacitor/push-notifications'
import { LocalNotifications } from '@capacitor/local-notifications'
import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import '@fontsource/oswald/300.css'
import '@fontsource/oswald/400.css'
import '@fontsource/oswald/500.css'
import '@fontsource/oswald/600.css'
import '@fontsource/oswald/700.css'

export async function initializeApp() {
  // Load fonts
  await loadFonts()
  
  // Initialize Capacitor plugins if running on native platform
  if (Capacitor.isNativePlatform()) {
    await initializeCapacitorPlugins()
  }

  // Initialize app state
  await initializeAppState()
}

async function loadFonts() {
  // Fonts are loaded via CSS imports above
  console.log('Fonts initialized')
}

async function initializeCapacitorPlugins() {
  try {
    // Get device info
    const deviceInfo = await Device.getInfo()
    console.log('Device Info:', deviceInfo)

    // Initialize push notifications
    await initializePushNotifications()

    // Initialize local notifications
    await initializeLocalNotifications()

    // Handle app state changes
    App.addListener('appStateChange', ({ isActive }) => {
      console.log('App state changed. Is active?', isActive)
    })

    // Handle deep links
    App.addListener('appUrlOpen', (event) => {
      console.log('App opened with URL:', event.url)
    })

  } catch (error) {
    console.error('Failed to initialize Capacitor plugins:', error)
  }
}

async function initializePushNotifications() {
  try {
    // Request permission for push notifications
    let permStatus = await PushNotifications.checkPermissions()
    
    if (permStatus.receive === 'prompt') {
      permStatus = await PushNotifications.requestPermissions()
    }
    
    if (permStatus.receive !== 'granted') {
      console.log('Push notification permission denied')
      return
    }

    // Register for push notifications
    await PushNotifications.register()

    // Add listeners
    PushNotifications.addListener('registration', (token) => {
      console.log('Push registration success, token: ' + token.value)
    })

    PushNotifications.addListener('registrationError', (error) => {
      console.error('Push registration error: ', error.error)
    })

    PushNotifications.addListener('pushNotificationReceived', (notification) => {
      console.log('Push received: ', notification)
    })

    PushNotifications.addListener('pushNotificationActionPerformed', (notification) => {
      console.log('Push action performed: ', notification)
    })

  } catch (error) {
    console.error('Failed to initialize push notifications:', error)
  }
}

async function initializeLocalNotifications() {
  try {
    // Request permission for local notifications
    const permStatus = await LocalNotifications.requestPermissions()
    
    if (permStatus.display !== 'granted') {
      console.log('Local notification permission denied')
      return
    }

    // Add listeners
    LocalNotifications.addListener('localNotificationReceived', (notification) => {
      console.log('Local notification received: ', notification)
    })

    LocalNotifications.addListener('localNotificationActionPerformed', (notification) => {
      console.log('Local notification action performed: ', notification)
    })

  } catch (error) {
    console.error('Failed to initialize local notifications:', error)
  }
}

async function initializeAppState() {
  // Initialize any app-wide state or services
  console.log('App state initialized')
}
