import request from '@/utils/request'

// 查询月台管理列表
export function listPlatform(query) {
  return request({
    url: '/system/platform/list',
    method: 'get',
    params: query
  })
}

// 查询月台管理详细
export function getPlatform(query) {
  return request({
    // url: '/system/platform/' + id,
    url: '/system/platform/platformById',
    method: 'get',
    params:query

  })
}

// 新增月台管理
export function addPlatform(data) {
  return request({
    url: '/system/platform',
    method: 'post',
    data: data
  })
}

// 修改月台管理
export function updatePlatform(data) {
  return request({
    url: '/system/platform',
    method: 'put',
    data: data
  })
}
// 释放月台
export function clearYtPlatform(data) {
  return request({
    url: '/system/platform/clearYt',
    method: 'post',
    data: data
  })
}
// 删除月台管理
export function delPlatform(id) {
  return request({
    url: '/system/platform/' + id,
    method: 'delete'
  })
}
//月台数实时展示
export function getPlatformNum() {
  return request({
    url: '/system/platform/getPlatformNum',
    method: 'get'
  })
}

// 月台禁用占用列表
export function platformInfo(phone) {
  return request({
    url: '/system/platform/selectPlatformInfo',
    method: 'get'
  })
}
// 月台呼叫
export function hjDriverInfo(query) {
  return request({
    url: '/system/reservation/hjDriver',
    method: 'get',
    params:query
  })
}
//待分配月台管理
export function getwaitPlatform(query) {
  return request({
    url: '/system/reservation/waitReceiveList',
    method: 'get',
    params:query
  })
}
// 优先指定月台
export function priorityPlatform(data) {
  return request({
    url: '/system/reservation/prioritizePlatform',
    method: 'post',
    data: data
  })
}
//转移月台
export function setTransferPlatform(data) {
  return request({
    url: '/system/reservation/transferPlatform',
    method: 'post',
    data: data
  })
}