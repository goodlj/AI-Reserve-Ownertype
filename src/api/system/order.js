import request from '@/utils/request'

// 查询预审单列表
export function listOrder(query) {
  return request({
    url: '/system/order/list',
    method: 'get',
    params: query
  })
}

// 查询预审单详细
export function getOrder(id) {
  return request({
    url: '/system/order/' + id,
    method: 'get'
  })
}

// 新增预审单
export function addOrder(data) {
  return request({
    url: '/system/order',
    method: 'post',
    data: data
  })
}

// 修改预审单
export function updateOrder(data) {
  return request({
    url: '/system/order',
    method: 'put',
    data: data
  })
}

// 删除预审单
export function delOrder(id) {
  return request({
    url: '/system/order/' + id,
    method: 'delete'
  })
}
//近效期查询
// export function listExpireDate(query) {
//   return request({
//     url: '/system/purchase/selectPurchaseOrderXq',
//     method: 'get',
//     params: query
//   })
// }
export function listExpireDate() {
  return request({
    url: '/system/purchase/selectPurchaseOrderXq',
    method: 'get',
  })
}