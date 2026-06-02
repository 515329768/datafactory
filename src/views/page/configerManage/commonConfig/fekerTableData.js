let dataList = [
  {
    id: 0,
    dataName: 'dataName',
    dataCenter: 'dataCenter',
    dataCenter2: 'dataCenter2',
    status: 1,
    offset1: 12,
    offset2: 24,
    offset3: 36,
    message: '备注备注备注备注备注',
  },
  {
    id: 1,
    dataName: '数据名称',
    dataCenter: '数据中心',
    dataCenter2: '仓库2',
    status: 1,
    offset1: 12,
    offset2: 24,
    offset3: 36,
    message: '备注备注备注备注备注',
  },
]
let id = 2
const del = (list) => {
  return new Promise((resovle, reject) => {
    setTimeout(() => {
      dataList = dataList.filter((item) => !list.includes(item))
      resovle()
    }, 5000)
  })
}

const add = (row) => {
  return new Promise((resovle, reject) => {
    setTimeout(() => {
      dataList.push({ ...row, id: id++ })
      resovle()
    }, 500)
  })
}

const edit = (row) => {
  return new Promise((resovle, reject) => {
    setTimeout(() => {
      const index = dataList.findIndex((item) => item === row)
      dataList.splice(index, 1, row)
      resovle()
    }, 500)
  })
}

function fetchTable() {
  return new Promise((resovle, reject) => {
    setTimeout(() => {
      resovle(dataList)
    }, 500)
  })
}

export { del, add, edit, fetchTable }
