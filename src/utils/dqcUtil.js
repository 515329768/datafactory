/* array.join(",") */
export function transformArrayToStr(array) {
  let result = ''
  if (array === undefined || array.length === 0) {
    return result
  }
  array.forEach((element) => {
    result += element + ','
  })
  return result.substring(0, result.length - 1)
}

export function isBlank(str) {
  return str === undefined || str === 'undefined' || str === '' || str === null
}

export function isNotBlank(str) {
  return !isBlank(str)
}
