import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getJoinUpSysDataListHttp(
  pageNum,
  pageSize,
  startTime,
  endTime,
  resourceId,
  dataName,
  tache,
  isLocal,
  direction
) {
  return http.$http.post(
    BaseUrl.getAccessAccessStateList,
    {
      pageNum,
      pageSize,
      startTime,
      endTime,
      resourceId,
      dataName,
      tache,
      isLocal,
      direction,
    },
    'json'
  )
}
export function getStandardizationJoinUpSysList(
  pageNum,
  pageSize,
  startTime,
  endTime,
  resourceId,
  dataName,
  tache
) {
  return http.$http.post(
    BaseUrl.getStandardizationJoinUpSysList,
    {
      pageNum,
      pageSize,
      startTime,
      endTime,
      resourceId,
      dataName,
      tache,
    },
    'json'
  )
}

export function updateStandardState(
  startTime,
  endTime,
  resourceId,
  accessSystem,
  dataSourceName,
  billTache
) {
  return http.$http.post(
    BaseUrl.updateStandardState,
    {
      startTime,
      endTime,
      resourceId,
      accessSystem,
      dataSourceName,
      billTache,
    },
    'json'
  )
}

export function updateAccessState(
  startTime,
  endTime,
  resourceId,
  accessSystem,
  dataSourceName,
  billTache
) {
  return http.$http.post(
    BaseUrl.updateAccessState,
    {
      startTime,
      endTime,
      resourceId,
      accessSystem,
      dataSourceName,
      billTache,
    },
    'json'
  )
}
