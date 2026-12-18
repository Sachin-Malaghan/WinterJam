import api from '@series-inc/rundot-game-sdk/api'
export function connect(pause, resume, onArea) {
  const lc = api.lifecycles ?? api.lifecycle
  lc.onPause(pause)
  lc.onResume(resume)
  const update = () => onArea(api.system.getSafeArea())
  lc.onSafeAreaChanged(update)
  update()
  return {
    storage: api.appStorage,
    ready: () => api.preloader.hideLoadScreen(),
  }
}
