import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*定时刷新时间间隔*/
export function getRefreshInterval() {
  return http.$http.get(BaseUrl.getPropertyRefreshIntervalUrl, null, 'json')
}

/*配置省市名称获取*/
export function getProvinceName() {
  return http.$http.get(BaseUrl.getProvinceNameUrl, null, 'json')
}

/*资产大屏数据获取*/
export function getPropertyLargeScreenData() {
  if (window.assetsLargeSreenMock) {
    return http.$http.get('static/mockData/assetsLargeSreenMockData.json')
  } else {
    return http.$http.get(BaseUrl.getPropertyLargeScreenDataUrl, null, 'json')
  }
}

export function getPropertyLargeScreenMockData() {
  return http.$http.get('static/mockData/assetsLargeSreenMockData.json')
}

/*宁波大屏*/
export function getPropertyLargeScreenDataForNB() {
  return http.$http.get(BaseUrl.getPropertyLargeScreenDataForNB, null, 'json')
}

/*全流程监控 假数据接口*/
export function getG6MockData() {
  return http.$http.get(BaseUrl.getG6MockData, null, 'json')
}
