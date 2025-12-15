import request from '@/utils/request'

// 查询预约管理详细
export function getList() {
  return request({
    url: '/system/set/list',
    method: 'get'
  })
}

// 新增收货管理
export function addReceive(data) {
  return request({
    url: '/system/set',
    method: 'post',
    data: data
  })
}

// 修改收货管理
export function updateReceive(data) {
  return request({
    url: '/system/set',
    method: 'put',
    data: data
  })
}

// 删除收货管理
export function delReceive(id) {
  return request({
    url: '/system/set/' + id,
    method: 'delete'
  })
}
// 一次性设置一个月的收货数量
export function setTakemonthList(query) {
  return request({
    url: '/system/set/setTakeMonth',
    method: 'post',
    params: query
  })
}
