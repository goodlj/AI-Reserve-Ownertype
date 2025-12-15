import request from '@/utils/request'

// 查询呼叫内容历史列表
export function listCall(query) {
  return request({
    url: '/system/call/list',
    method: 'get',
    params: query
  })
}

// 查询呼叫内容历史详细
export function getCall(id) {
  return request({
    url: '/system/call/' + id,
    method: 'get'
  })
}

// 新增呼叫内容历史
export function addCall(data) {
  return request({
    url: '/system/call',
    method: 'post',
    data: data
  })
}

// 修改呼叫内容历史
export function updateCall(data) {
  return request({
    url: '/system/call',
    method: 'put',
    data: data
  })
}

// 删除呼叫内容历史
export function delCall(id) {
  return request({
    url: '/system/call/' + id,
    method: 'delete'
  })
}
