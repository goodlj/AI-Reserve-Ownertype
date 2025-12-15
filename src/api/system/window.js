import request from '@/utils/request'

// 查询审单窗口列表
export function listWindow(query) {
  return request({
    url: '/system/window/list',
    method: 'get',
    params: query
  })
}

// 查询审单窗口详细
export function getWindow(id) {
  return request({
    url: '/system/window/' + id,
    method: 'get'
  })
}

// 新增审单窗口
export function addWindow(data) {
  return request({
    url: '/system/window',
    method: 'post',
    data: data
  })
}

// 修改审单窗口
export function updateWindow(data) {
  return request({
    url: '/system/window',
    method: 'put',
    data: data
  })
}

// 删除审单窗口
export function delWindow(id) {
  return request({
    url: '/system/window/' + id,
    method: 'delete'
  })
}
