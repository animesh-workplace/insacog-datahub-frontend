import Vue from 'vue'
import VueNativeSock from 'vue-native-websocket'

const resolveWsBaseUrl = () => {
  if (process.env.WS_BASE_URL) {
    return process.env.WS_BASE_URL.replace(/\/+$/, '')
  }
  const protocol = window.location.protocol === 'https:' ? 'wss://' : 'ws://'
  const routerBase = (process.env.ROUTER_BASE || '/insacog/').replace(/\/+$/, '')
  return `${protocol}${window.location.host}${routerBase}/wsa`
}

export default ({ store }, inject) => {
  Vue.use(VueNativeSock, `${resolveWsBaseUrl()}/frontend/`, {
		store: store,
		format: 'json',
  		connectManually: true,
  })
}
