import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getTimeFieldRuleApi(param) {
  return http.$http.get(BaseUrl.getTimeFieldRuleUrl, param, 'json')
}

// /otherRule/getStatementFieldRule
export function getStatementFieldRuleApi(param) {
  return http.$http.get(BaseUrl.getStatementFieldRuleUrl, param, 'json')
}

export function getObjectFieldListApi(param) {
  return http.$http.get(BaseUrl.getObjectFieldListUrl, param, 'json')
}

export function timeFieldTypeEnumApi(param) {
  return http.$http.get(BaseUrl.timeFieldTypeEnumUrl, param, 'json')
}

export function saveTimeFieldRuleApi(param) {
  return http.$http.post(BaseUrl.saveTimeFieldRuleUrl, param, 'json')
}

export function saveStatementFieldRuleApi(param) {
  return http.$http.post(BaseUrl.saveStatementFieldRuleUrl, param, 'json')
}

export function fileUploadInfoListApi(param) {
  return http.$http.get(BaseUrl.fileUploadInfoListUrl, param, 'json')
}

export function fileUploadStoreTypeEnumApi(param) {
  return http.$http.get(BaseUrl.fileUploadStoreTypeEnumUrl, param, 'json')
}

export function storeGroupsApi(param) {
  return http.$http.get(BaseUrl.storeGroupsUrl, param, 'json')
}

export function fileSuffixEnumApi(param) {
  return http.$http.get(BaseUrl.fileSuffixEnumUrl, param, 'json')
}

export function fileUploadFilterTypeEnumApi(param) {
  return http.$http.get(BaseUrl.fileUploadFilterTypeEnumUrl, param, 'json')
}

export function compareTypeEnumApi(param) {
  return http.$http.get(BaseUrl.compareTypeEnumUrl, param, 'json')
}

export function saveFileUploadInfoApi(param) {
  return http.$http.post(BaseUrl.saveFileUploadInfoUrl, param, 'json')
}

export function deleteFileUploadInfoApi(param) {
  return http.$http.post(BaseUrl.deleteFileUploadInfoUrl, param, 'json')
}

// "/other/saveEntityFileInfo",
export function saveEntityFileInfoApi(param) {
  return http.$http.post(BaseUrl.saveEntityFileInfoUrl, param, 'json')
}

// "/other/objectFieldList"
export function objectFieldListApi(param) {
  return http.$http.get(BaseUrl.objectFieldListUrl, param, 'json')
}

// "/other/entityFileInfo"
export function entityFileInfoApi(param) {
  return http.$http.get(BaseUrl.entityFileInfoUrl, param, 'json')
}

// "/other/fileEncodeInfoList"
export function fileEncodeInfoListApi(param) {
  return http.$http.get(BaseUrl.fileEncodeInfoListUrl, param, 'json')
}

// "/other/fileEncodeTypeEnum"
export function fileEncodeTypeEnumApi(param) {
  return http.$http.get(BaseUrl.fileEncodeTypeEnumUrl, param, 'json')
}

// "/other/deleteFileEncodeInfo"
export function deleteFileEncodeInfoApi(param) {
  return http.$http.post(BaseUrl.deleteFileEncodeInfoUrl, param, 'json')
}

// "/other/saveFileEncodeInfo"
export function saveFileEncodeInfoApi(param) {
  return http.$http.post(BaseUrl.saveFileEncodeInfoUrl, param, 'json')
}
