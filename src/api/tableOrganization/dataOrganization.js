import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取数据库的相关信息
export function getSecondaryClassifyList(dataOrganizationType) {
  return http.$http.get(
    BaseUrl.getSecondaryClassifyListUrl,
    {
      dataOrganizationType,
    },
    'json'
  )
}

export function getSecondaryClassifyListTree(dataOrganizationType) {
  return http.$http.get(
    BaseUrl.getSecondaryClassifyListTreetUrl,
    {
      dataOrganizationType,
    },
    'json'
  )
}

// 获取来源厂商
export function getManufacturers() {
  return http.$http.get(BaseUrl.getManufacturersUrl, {}, 'json')
}

// 获取事权单位
export function getAuthorities() {
  return http.$http.get(BaseUrl.getAuthoritiesUrl, {}, 'json')
}

// 获取数据组织数据
export function getDataOrganization(
  dataOrganizationType,
  classify,
  classifyid,
  manufacturer,
  authority,
  search,
  dataSet
) {
  return http.$http.get(
    BaseUrl.getDataOrganizationUrl,
    {
      dataOrganizationType,
      classify,
      classifyid,
      manufacturer,
      authority,
      search,
      dataSet,
    },
    'json'
  )
}
