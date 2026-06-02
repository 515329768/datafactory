import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getMidInfoApi(param) {
  return http.$http.get(BaseUrl.getMidInfoUrl, param, 'json')
}

export function getObjectFieldListApi(param) {
  return http.$http.get(BaseUrl.getObjectFieldListUrl, param, 'json')
}

export function deleteMidApi(param) {
  return http.$http.get(BaseUrl.deleteMidUrl, param, 'json')
}

export function saveOrUpdateMidApi(param) {
  return http.$http.post(BaseUrl.saveOrUpdateMidUrl, param, 'json')
}

export function getFilterRuleListApi(param) {
  return http.$http.get(BaseUrl.getFilterRuleListUrl, param, 'json')
}
export function getFilterRuleApi(param) {
  return http.$http.get(BaseUrl.getFilterRuleUrl, param, 'json')
}

// export function getObjectFieldListApi(param) {
//     return http.$http.get(BaseUrl.getObjectFieldListUrl, param, "json");
// }

export function deleteFilterRuleByFieldApi(param) {
  return http.$http.post(BaseUrl.deleteFilterRuleByFieldUrl, param, 'json')
}

export function saveOrUpdateFilterRuleApi(param) {
  return http.$http.post(BaseUrl.saveOrUpdateFilterRuleUrl, param, 'json')
}

export function getUnifyRuleListApi(param) {
  return http.$http.get(BaseUrl.getUnifyRuleListUrl, param, 'json')
}

export function getUnifyTypeApi(param) {
  return http.$http.get(BaseUrl.getUnifyTypeUrl, param, 'json')
}

// export function getObjectFieldListApi(param) {
//     return http.$http.get(BaseUrl.getObjectFieldListUrl, param, "json");
// }

export function saveOrUpdateUnifyApi(param) {
  return http.$http.post(BaseUrl.saveOrUpdateUnifyUrl, param, 'json')
}

export function deleteUnifyRuleApi(param) {
  return http.$http.post(BaseUrl.deleteUnifyRuleUrl, param, 'json')
}

export function getDataVerificationList(param) {
  return http.$http.get(BaseUrl.getDataVerificationListUrl, param, 'json')
}
export function getVerificationTypeEnum(param) {
  return http.$http.get(BaseUrl.getVerificationTypeEnumUrl, param, 'json')
}
export function getOperatorEnum(param) {
  return http.$http.get(BaseUrl.getOperatorEnumUrl, param, 'json')
}
export function saveOrUpdateDataVerification(param) {
  return http.$http.post(BaseUrl.saveOrUpdateDataVerificationUrl, param, 'json')
}
export function deleteDataVerification(param) {
  return http.$http.post(BaseUrl.deleteDataVerificationUrl, param, 'json')
}
