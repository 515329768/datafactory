import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function loadFieldTerms(fieldTermType, query) {
  return http.$http.get(
    BaseUrl.loadFieldTermsUrl,
    {
      fieldTermType,
      query,
    },
    'json'
  )
}

export function loadFilteredData(
  fieldTermType,
  fieldTermConfirmed,
  composeTerm
) {
  return http.$http.post(
    BaseUrl.loadFilteredDataUrl,
    {
      fieldTermType,
      fieldTermConfirmed,
      composeTerm,
    },
    'json'
  )
}
