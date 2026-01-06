import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function initNotifications() {
  try {
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  } catch (e) {
    return false;
  }
}

export async function enviarNotificacion(titulo, cuerpo) {
  try {
    await Notifications.scheduleNotificationAsync({
      content: { title: titulo, body: cuerpo },
      trigger: { seconds: 1 },
    });
  } catch (e) {
    // silenciar errores en ambientes donde las notificaciones no están disponibles
    console.warn('No se pudo enviar notificación', e);
  }
}
